"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import type {
  GitHubContributionDay,
  GitHubContributionLevel,
  GitHubContributionMonth,
  GitHubContributionWeek,
} from "@/types/portfolio";

type GitHubHeatmapProps = {
  available: boolean;
  totalContributions: number | null;
  weeks: GitHubContributionWeek[];
  months: GitHubContributionMonth[];
  profileUrl: string;
  username: string;
};

const LEVEL_CLASSES: Record<GitHubContributionLevel, string> = {
  0: "bg-[#161B22] border-white/[0.04] hover:border-white/35",
  1: "bg-[#384B10] border-[#4E6916] hover:border-[#C6F432]",
  2: "bg-[#638C1A] border-[#7EB022] hover:border-[#C6F432]",
  3: "bg-[#93C724] border-[#ADE330] hover:border-white",
  4: "bg-[#C6F432] border-[#D8FA69] shadow-[0_0_8px_rgba(198,244,50,0.45)] hover:border-white",
};

const WEEKDAY_ROWS = ["", "Mon", "", "Wed", "", "Fri", ""] as const;

type HoveredCell = {
  day: GitHubContributionDay;
  weekIndex: number;
  dayIndex: number;
};

/**
 * Interactive 12-month contribution calendar modeled closely on GitHub's native contribution graph
 * inside DTR's dark + neon-lime developer dashboard aesthetic.
 */
export function GitHubHeatmap({
  available,
  totalContributions,
  weeks,
  months,
  profileUrl,
  username,
}: GitHubHeatmapProps) {
  const [hovered, setHovered] = useState<HoveredCell | null>(null);

  if (!available || weeks.length === 0) {
    return (
      <div
        data-github-panel
        className="cyber-clip border border-border-strong bg-bg-elevated/90 p-5 sm:p-7"
      >
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              CONTRIBUTION CALENDAR // FALLBACK
            </p>
            <p className="text-sm text-text-secondary">
              Contribution calendar telemetry for{" "}
              <span className="text-text-primary">@{username}</span> is temporarily unavailable
              from GitHub.
            </p>
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="cyber-clip-sm inline-flex shrink-0 items-center gap-2 border border-border-accent bg-accent/10 px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] text-accent transition-colors hover:bg-accent hover:text-bg-primary"
          >
            View Contributions on GitHub ↗
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      data-github-panel
      className="cyber-clip relative border border-border-strong/80 bg-bg-elevated/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.65)] sm:p-7"
    >
      {/* Headline Contribution Count Directly Above Graph (Native GitHub Layout) */}
      <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
        <h3 className="font-display text-lg font-semibold tracking-tight text-text-primary sm:text-xl">
          {totalContributions !== null
            ? `${totalContributions.toLocaleString()} contributions in the last year`
            : "Contributions in the last year"}
        </h3>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
          @{username} {"//"} 12-MONTH ACTIVITY
        </span>
      </div>

      {/* Bordered Native-Style Contribution Calendar Frame */}
      <div className="border border-border-subtle bg-[#0B0B0D] p-4 sm:p-5">
        {/* Scroll-Safe Inner Container (top headroom prevents clipping Row 0 hover tooltips) */}
        <div className="-mt-9 overflow-x-auto pt-9 pb-1">
          <div className="mx-auto w-max">
            {/* Month Labels Aligned Pixel-Accurately to Week Columns */}
            <div className="mb-2 flex items-center gap-2.5 pl-[34px]">
              <div
                className="grid gap-[4px]"
                style={{ gridTemplateColumns: `repeat(${weeks.length}, 14px)` }}
              >
                {months.map((m) => (
                  <span
                    key={`${m.label}-${m.weekIndex}`}
                    style={{ gridColumnStart: m.weekIndex + 1 }}
                    className="col-span-3 font-mono text-[11px] text-text-secondary"
                  >
                    {m.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Weekday Axis + 53×7 Compact Square Cells */}
            <div className="flex items-start gap-2.5">
              <div className="grid w-6 shrink-0 grid-rows-7 gap-[4px]">
                {WEEKDAY_ROWS.map((day, rowIdx) => (
                  <span
                    key={rowIdx}
                    className="flex h-[14px] items-center font-mono text-[10px] text-text-muted"
                  >
                    {day}
                  </span>
                ))}
              </div>

              <div
                className="grid gap-[4px]"
                style={{ gridTemplateColumns: `repeat(${weeks.length}, 14px)` }}
                onMouseLeave={() => setHovered(null)}
              >
                {weeks.map((week, weekIndex) => (
                  <div key={weekIndex} className="grid grid-rows-7 gap-[4px]">
                    {week.days.map((day, dayIndex) => {
                      if (!day) {
                        return (
                          <span key={dayIndex} aria-hidden="true" className="h-[14px] w-[14px]" />
                        );
                      }

                      const isHovered =
                        hovered?.day.date === day.date && hovered.weekIndex === weekIndex;
                      const alignRightEdge = weekIndex > weeks.length - 10;
                      const alignLeftEdge = weekIndex < 8;

                      return (
                        <div key={day.date} className="relative h-[14px] w-[14px]">
                          <button
                            type="button"
                            aria-label={day.tooltip}
                            data-heatmap-cell={day.date}
                            onMouseEnter={() => setHovered({ day, weekIndex, dayIndex })}
                            onFocus={() => setHovered({ day, weekIndex, dayIndex })}
                            onBlur={() => setHovered(null)}
                            className={cn(
                              "block h-[14px] w-[14px] cursor-pointer rounded-[2px] border transition-transform duration-150 focus:outline-none focus:ring-1 focus:ring-accent",
                              LEVEL_CLASSES[day.level],
                              isHovered && "z-20 scale-125",
                            )}
                          />

                          {isHovered ? (
                            <div
                              role="tooltip"
                              data-heatmap-tooltip
                              className={cn(
                                "pointer-events-none absolute bottom-full z-40 mb-2 w-max whitespace-nowrap border border-border-accent bg-bg-primary/95 px-2.5 py-1 font-mono text-[11px] text-text-primary shadow-[0_10px_30px_rgba(0,0,0,0.9)]",
                                alignRightEdge
                                  ? "right-0"
                                  : alignLeftEdge
                                    ? "left-0"
                                    : "left-1/2 -translate-x-1/2",
                              )}
                            >
                              {day.tooltip}
                            </div>
                          ) : null}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legend & Live Readout Strip inside Graph Frame (Native GitHub Pattern) */}
        <div className="mt-3 flex flex-col justify-between gap-2 border-t border-border-subtle/70 pt-3 sm:flex-row sm:items-center">
          <p
            aria-live="polite"
            className="min-h-[1.15rem] font-mono text-[11px] text-text-secondary"
          >
            {hovered
              ? hovered.day.tooltip
              : "Hover any square to inspect daily contribution activity."}
          </p>

          <div
            aria-label="Contribution intensity legend"
            className="flex items-center gap-1.5 font-mono text-[11px] text-text-muted"
          >
            <span>Less</span>
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <span
                key={lvl}
                aria-hidden="true"
                className={cn("h-3 w-3 rounded-[2px] border", LEVEL_CLASSES[lvl])}
              />
            ))}
            <span>More</span>
          </div>
        </div>
      </div>
    </div>
  );
}
