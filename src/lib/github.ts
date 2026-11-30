import { GITHUB_CONFIG } from "@/data/github";
import type {
  GitHubActivityPayload,
  GitHubContributionDay,
  GitHubContributionLevel,
  GitHubContributionMonth,
  GitHubContributionWeek,
  GitHubLanguageShare,
} from "@/types/portfolio";

type RawGitHubUser = {
  login: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

type RawGitHubRepo = {
  id: number;
  name: string;
  language: string | null;
  stargazers_count: number;
};

type CacheEntry = {
  payload: GitHubActivityPayload;
  cachedAt: number;
};

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const STALE_FALLBACK_MS = 24 * 60 * 60 * 1000; // 24 hours on upstream failure
const serverCache = new Map<string, CacheEntry>();

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

function githubHeaders(accept = "application/vnd.github+json"): HeadersInit {
  const headers: Record<string, string> = {
    Accept: accept,
    "User-Agent": "dtr-portfolio-telemetry",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

function clampLevel(raw: number): GitHubContributionLevel {
  if (raw <= 0) return 0;
  if (raw === 1) return 1;
  if (raw === 2) return 2;
  if (raw === 3) return 3;
  return 4;
}

function formatIsoTooltipDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function parseContributionCalendar(html: string): {
  totalContributions: number | null;
  weeks: GitHubContributionWeek[];
  months: GitHubContributionMonth[];
} {
  const tdMatches = [...html.matchAll(/<td\b([^>]*data-date="[^"]+"[^>]*)>/g)];
  if (tdMatches.length === 0) {
    throw new Error("Contribution calendar days not found in response");
  }

  const tipMatches = [
    ...html.matchAll(
      /<tool-tip[^>]*for="(contribution-day-component-[^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/g,
    ),
  ];
  const tooltipCountById = new Map<string, number>();
  for (const m of tipMatches) {
    const id = m[1];
    const tipText = m[2].replace(/\s+/g, " ").trim();
    const countMatch = tipText.match(/^(\d+)\s+contribution/i);
    tooltipCountById.set(id, countMatch ? Number(countMatch[1]) : 0);
  }

  const daysMap = new Map<string, GitHubContributionDay>();
  let summedCount = 0;

  for (const m of tdMatches) {
    const attrs = m[1];
    const id = attrs.match(/\bid="([^"]+)"/)?.[1];
    const date = attrs.match(/\bdata-date="(\d{4}-\d{2}-\d{2})"/)?.[1];
    const rawLevel = Number(attrs.match(/\bdata-level="(\d)"/)?.[1] ?? 0);
    if (!date) continue;

    const count = id ? (tooltipCountById.get(id) ?? 0) : 0;
    summedCount += count;

    const formattedDate = formatIsoTooltipDate(date);
    const countLabel =
      count === 0
        ? "No contributions"
        : count === 1
          ? "1 contribution"
          : `${count} contributions`;

    daysMap.set(date, {
      date,
      count,
      level: clampLevel(rawLevel),
      tooltip: `${countLabel} on ${formattedDate}`,
    });
  }

  const sortedDays = Array.from(daysMap.values()).sort((a, b) => a.date.localeCompare(b.date));
  if (sortedDays.length === 0) {
    throw new Error("Contribution calendar produced zero valid dates");
  }

  // Group chronologically into Sun(0)..Sat(6) columns
  const weeks: GitHubContributionWeek[] = [];
  let currentWeek: (GitHubContributionDay | null)[] = Array(7).fill(null);

  for (const day of sortedDays) {
    const dt = new Date(`${day.date}T00:00:00Z`);
    const dow = dt.getUTCDay();
    if (dow === 0 && currentWeek.some((cell) => cell !== null)) {
      weeks.push({ days: currentWeek });
      currentWeek = Array(7).fill(null);
    }
    currentWeek[dow] = day;
  }
  if (currentWeek.some((cell) => cell !== null)) {
    weeks.push({ days: currentWeek });
  }

  // Use Thursday (days[3]) as the week anchor so partial leading days do not mislabel month headers
  const months: GitHubContributionMonth[] = [];
  let lastMonth = -1;
  let lastWeekIdx = -3;

  weeks.forEach((week, weekIndex) => {
    const anchorDay =
      week.days[3] ?? week.days.find((d): d is GitHubContributionDay => d !== null);
    if (!anchorDay) return;
    const month = new Date(`${anchorDay.date}T00:00:00Z`).getUTCMonth();
    if (month !== lastMonth) {
      if (weekIndex - lastWeekIdx >= 2) {
        months.push({ label: MONTH_NAMES[month], weekIndex });
        lastWeekIdx = weekIndex;
      }
      lastMonth = month;
    }
  });

  const headlineMatch = html.match(/([\d,]+)\s+contributions?\s+in the last year/i);
  const headlineTotal = headlineMatch ? Number(headlineMatch[1].replace(/,/g, "")) : null;

  return {
    totalContributions:
      headlineTotal !== null && !Number.isNaN(headlineTotal) ? headlineTotal : summedCount,
    weeks,
    months,
  };
}

function buildLanguageDistribution(repos: RawGitHubRepo[]): {
  languages: GitHubLanguageShare[];
  detectedLanguageRepoCount: number;
} {
  const counts = new Map<string, number>();
  let detected = 0;

  for (const repo of repos) {
    if (!repo.language) continue;
    detected += 1;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  if (detected === 0) {
    return { languages: [], detectedLanguageRepoCount: 0 };
  }

  const languages = Array.from(counts.entries())
    .map(([name, repoCount]) => ({
      name,
      repoCount,
      percentage: Math.round((repoCount / detected) * 1000) / 10,
    }))
    .sort((a, b) => b.repoCount - a.repoCount || a.name.localeCompare(b.name));

  return { languages, detectedLanguageRepoCount: detected };
}

/**
 * Fetches live GitHub statistics, language distribution, and 12-month contribution calendar
 * server-side with memory caching and graceful contribution fallbacks.
 */
export async function getGitHubActivity(
  username = GITHUB_CONFIG.username,
  options?: { bypassCache?: boolean },
): Promise<GitHubActivityPayload> {
  const cacheKey = username.toLowerCase();
  const cached = serverCache.get(cacheKey);
  const now = Date.now();

  if (!options?.bypassCache && cached && now - cached.cachedAt < CACHE_TTL_MS) {
    return { ...cached.payload, cached: true };
  }

  try {
    const [userRes, reposRes, contribHtmlRes] = await Promise.allSettled([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers: githubHeaders(),
        signal: AbortSignal.timeout(8000),
        cache: "no-store",
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`,
        {
          headers: githubHeaders(),
          signal: AbortSignal.timeout(8000),
          cache: "no-store",
        },
      ),
      fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
        headers: {
          "User-Agent": "dtr-portfolio-telemetry",
          "X-Requested-With": "XMLHttpRequest",
        },
        signal: AbortSignal.timeout(7000),
        cache: "no-store",
      }),
    ]);

    if (userRes.status !== "fulfilled" || !userRes.value.ok) {
      throw new Error("GitHub user REST request failed");
    }
    if (reposRes.status !== "fulfilled" || !reposRes.value.ok) {
      throw new Error("GitHub repositories REST request failed");
    }

    const user = (await userRes.value.json()) as RawGitHubUser;
    const repos = (await reposRes.value.json()) as RawGitHubRepo[];
    if (!Array.isArray(repos)) {
      throw new Error("Invalid repositories payload from GitHub REST API");
    }

    const totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);
    const { languages, detectedLanguageRepoCount } = buildLanguageDistribution(repos);

    let contributionsAvailable = false;
    let totalContributions: number | null = null;
    let contributionWeeks: GitHubContributionWeek[] = [];
    let contributionMonths: GitHubContributionMonth[] = [];

    if (contribHtmlRes.status === "fulfilled" && contribHtmlRes.value.ok) {
      try {
        const contribHtml = await contribHtmlRes.value.text();
        const parsed = parseContributionCalendar(contribHtml);
        totalContributions = parsed.totalContributions;
        contributionWeeks = parsed.weeks;
        contributionMonths = parsed.months;
        contributionsAvailable = true;
      } catch {
        contributionsAvailable = false;
      }
    }

    const payload: GitHubActivityPayload = {
      username: user.login || username,
      profileUrl: user.html_url || GITHUB_CONFIG.profileUrl,
      fetchedAt: new Date().toISOString(),
      cached: false,
      stats: {
        publicRepos: user.public_repos ?? repos.length,
        totalStars,
        followers: user.followers ?? 0,
        following: user.following ?? 0,
        totalContributions,
      },
      languages,
      detectedLanguageRepoCount,
      contributionsAvailable,
      contributionWeeks,
      contributionMonths,
    };

    serverCache.set(cacheKey, { payload, cachedAt: now });
    return payload;
  } catch (error) {
    if (cached && now - cached.cachedAt < STALE_FALLBACK_MS) {
      return { ...cached.payload, cached: true };
    }
    throw error;
  }
}
