import { connection } from "next/server";
import { NextResponse } from "next/server";
import { GITHUB_CONFIG } from "@/data/github";
import { getGitHubActivity } from "@/lib/github";

/**
 * Runtime API route exposing normalized GitHub telemetry for the portfolio dashboard.
 * Keeps requests dynamic on request-time while caching upstream calls server-side and via HTTP headers.
 */
export async function GET(request: Request) {
  await connection();

  const { searchParams } = new URL(request.url);
  const bypassCache = searchParams.get("refresh") === "1";

  try {
    const payload = await getGitHubActivity(GITHUB_CONFIG.username, { bypassCache });

    return NextResponse.json(payload, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
        "X-GitHub-Cache": payload.cached ? "HIT" : "MISS",
      },
    });
  } catch {
    return NextResponse.json(
      {
        error: "Unable to sync live telemetry from GitHub right now.",
        profileUrl: GITHUB_CONFIG.profileUrl,
      },
      { status: 502 },
    );
  }
}
