"use client";

import type { JSX } from "react";
import { Bar, BarChart, Cell, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  formatPlaytimeHours,
  type PlaytimeEstimates,
} from "@/lib/playtime-estimates";
import type { Locale } from "@/lang/locales";
import { cn } from "@/lib/utils";

const chartConfig = {
  hours: {
    label: "Hours",
    color: "var(--color-data-accent)",
  },
} satisfies ChartConfig;

export type PlaytimeBeatPanelCopy = {
  title: string;
  subtitle: string;
  disclaimer: string;
  main: string;
  extras: string;
  completionist: string;
  average: string;
  communityBadge: string;
  noData: string;
};

export type PlaytimeBeatPanelProps = {
  locale: Locale;
  estimates: PlaytimeEstimates;
  copy: PlaytimeBeatPanelCopy;
  className?: string;
};

type PlaytimeEstimateBucketKey =
  "main" | "extras" | "completionist" | "average";

const labelForBucket = (
  key: PlaytimeEstimateBucketKey,
  copy: PlaytimeBeatPanelCopy,
): string => {
  if (key === "main") {
    return copy.main;
  }
  if (key === "extras") {
    return copy.extras;
  }
  if (key === "completionist") {
    return copy.completionist;
  }
  return copy.average;
};

const BAR_COLORS = [
  "var(--color-data-accent)",
  "var(--color-brand-primary)",
  "var(--color-brand-accent)",
  "var(--color-palette-neutral-500)",
];

const DurationTooltip = ({
  active,
  payload,
}: {
  active?: boolean;
  payload?: ReadonlyArray<{
    payload?: { label?: string; hours?: number };
  }>;
}): JSX.Element | null => {
  if (!active || !payload?.length) {
    return null;
  }
  const row = payload[0]?.payload;
  if (!row) {
    return null;
  }
  return (
    <div
      className="rounded-lg border border-[var(--color-border)]/40 bg-[var(--color-surface-elevated)] px-3 py-2 text-xs shadow-[var(--shadow-elevated)]"
      role="status"
    >
      <p className="font-semibold text-[var(--color-text-primary)]">
        {row.label}
      </p>
      <p className="mt-1 font-mono tabular-nums text-[var(--color-data-accent)]">
        {row.hours}h
      </p>
    </div>
  );
};

export const PlaytimeBeatPanel = ({
  locale,
  estimates,
  copy,
  className,
}: PlaytimeBeatPanelProps) => {
  if (!estimates.hasData || estimates.buckets.length === 0) {
    return (
      <section
        aria-labelledby="playtime-beat-heading"
        className={cn(
          "rounded-[var(--radius-editorial)] border border-[var(--color-border)]/30 bg-[image:var(--gradient-section-atmosphere)] p-6 sm:p-8",
          className,
        )}
      >
        <h2
          id="playtime-beat-heading"
          className="font-[family-name:var(--font-family-display)] text-xl font-bold text-[var(--color-text-primary)] sm:text-2xl"
        >
          {copy.title}
        </h2>
        <p className="mt-3 text-sm text-[var(--color-text-muted)]">
          {copy.noData}
        </p>
      </section>
    );
  }

  const maxHours = Math.max(...estimates.buckets.map((b) => b.hours), 1);

  const chartData = estimates.buckets.map((bucket, index) => ({
    id: bucket.key,
    label: labelForBucket(bucket.labelKey, copy),
    hours: bucket.hours,
    fill: BAR_COLORS[index % BAR_COLORS.length],
    pct: Math.round((bucket.hours / maxHours) * 100),
  }));

  return (
    <section
      aria-labelledby="playtime-beat-heading"
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-editorial)] border border-[var(--color-border)]/30 bg-[image:var(--gradient-section-atmosphere)] p-6 shadow-[var(--shadow-glow-brand)] sm:p-8",
        className,
      )}
    >
      <div
        className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-[var(--color-data-accent)]/10 blur-3xl"
        aria-hidden
      />
      <header className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[var(--color-data-accent)]">
            {copy.communityBadge}
          </p>
          <h2
            id="playtime-beat-heading"
            className="font-[family-name:var(--font-family-display)] text-2xl font-bold leading-tight text-[var(--color-text-primary)] sm:text-3xl"
          >
            {copy.title}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-text-primary)]/80">
            {copy.subtitle}
          </p>
        </div>
        <span className="rounded-[var(--radius-pill)] border border-[var(--color-data-accent)]/35 bg-[var(--color-data-accent)]/10 px-3 py-1 text-xs font-medium text-[var(--color-data-accent)]">
          {formatPlaytimeHours(estimates.sourceAverageHours, locale)}{" "}
          {copy.average.toLowerCase()}
        </span>
      </header>

      <div className="relative mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {chartData.map((row) => (
            <li
              key={row.id}
              className="group rounded-xl border border-[var(--color-border)]/25 bg-black/25 p-4 transition hover:border-[var(--color-data-accent)]/50"
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                  {row.label}
                </p>
                <p className="font-[family-name:var(--font-family-mono)] text-2xl font-bold tabular-nums text-[var(--color-text-primary)]">
                  {formatPlaytimeHours(row.hours, locale)}
                </p>
              </div>
              <div
                className="mt-3 h-1.5 overflow-hidden rounded-full bg-[var(--color-border)]/30"
                role="presentation"
              >
                <div
                  className="h-full rounded-full bg-[image:var(--gradient-score-glow)] transition-[width] duration-500"
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-52 w-full min-w-0 lg:h-56"
          initialDimension={{ width: 480, height: 224 }}
        >
          <BarChart
            data={chartData}
            layout="vertical"
            margin={{ left: 8, right: 16, top: 8, bottom: 8 }}
          >
            <XAxis type="number" hide domain={[0, maxHours]} />
            <YAxis
              type="category"
              dataKey="label"
              width={108}
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--color-text-muted)", fontSize: 11 }}
            />
            <ChartTooltip
              cursor={{ fill: "rgba(61, 214, 198, 0.08)" }}
              content={({ active, payload }) => (
                <DurationTooltip active={active} payload={payload} />
              )}
            />
            <Bar dataKey="hours" radius={[0, 8, 8, 0]} maxBarSize={28}>
              {chartData.map((entry) => (
                <Cell key={entry.id} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </div>

      <p className="relative mt-6 text-xs leading-relaxed text-[var(--color-text-muted)]">
        {copy.disclaimer}
      </p>
    </section>
  );
};
