"use client";

import type { JSX } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  type TooltipValueType,
} from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  type ChartConfig,
} from "@/components/ui/chart";
import type { GameDetailCopy } from "@/lib/game-detail-props";
import { formatCompactNumber } from "@/lib/game-format";
import type { Locale } from "@/lang/locales";
import type { RawgGameDetail } from "@/types/rawg-game-detail";

const chartConfig = {
  score: {
    label: "Score",
    color: "var(--color-brand-primary)",
  },
} satisfies ChartConfig;

const ratingTone = (title: string): "positive" | "mixed" | "low" => {
  const t = title.toLowerCase();
  if (t.includes("exceptional") || t.includes("recommended")) {
    return "positive";
  }
  if (t.includes("meh") || t.includes("mixed")) {
    return "mixed";
  }
  return "low";
};

const toneColor = (tone: "positive" | "mixed" | "low"): string => {
  if (tone === "positive") {
    return "var(--color-brand-primary)";
  }
  if (tone === "mixed") {
    return "var(--color-brand-highlight-end)";
  }
  return "var(--color-palette-neutral-500)";
};

type RatingTooltipPayload = {
  label?: string;
  value?: number;
};

const RatingsTooltipBody = ({
  active,
  payload,
  breakdownLabel,
}: {
  active?: boolean;
  payload?: ReadonlyArray<{
    payload?: RatingTooltipPayload;
    value?: TooltipValueType;
  }>;
  breakdownLabel: string;
}): JSX.Element | null => {
  if (!active || !payload?.length) {
    return null;
  }

  const row = payload[0];
  const barLabel =
    typeof row?.payload?.label === "string" ? row.payload.label : "";
  const raw = row?.value ?? row?.payload?.value;
  const pct =
    typeof raw === "number"
      ? raw.toLocaleString(undefined, {
          minimumFractionDigits: 0,
          maximumFractionDigits: 2,
        })
      : Array.isArray(raw)
        ? raw.join(", ")
        : String(raw ?? "");

  return (
    <div
      className="pointer-events-none rounded-lg border border-[var(--color-border)] bg-[var(--color-palette-white)] px-3 py-2 text-left text-xs shadow-xl"
      role="status"
      aria-live="polite"
    >
      <p className="font-semibold leading-snug text-[var(--color-text-inverse)]">
        {barLabel}
      </p>
      <p className="mt-2 leading-snug text-[var(--color-text-inverse)]">
        <span className="font-mono font-bold tabular-nums">{pct}%</span>
        <span className="mx-1.5 text-[var(--color-text-muted)]" aria-hidden>
          ·
        </span>
        <span className="text-[var(--color-text-inverse)]/90">
          {breakdownLabel}
        </span>
      </p>
    </div>
  );
};

export type GameMetricsPanelProps = {
  game: RawgGameDetail;
  locale: Locale;
  copy: GameDetailCopy["metrics"];
  achievementsLabel: string;
  labelCopy: Pick<GameDetailCopy["metrics"], "positive" | "mixed" | "low">;
};

export const GameMetricsPanel = ({
  game,
  locale,
  copy,
  achievementsLabel,
  labelCopy,
}: GameMetricsPanelProps) => {
  const ratingsSorted = [...(game.ratings ?? [])].sort(
    (a, b) => b.percent - a.percent,
  );

  const chartData = ratingsSorted.map((row) => {
    const tone = ratingTone(row.title);
    const label =
      tone === "positive"
        ? labelCopy.positive
        : tone === "mixed"
          ? labelCopy.mixed
          : labelCopy.low;
    return {
      id: row.id,
      label,
      value: row.percent,
      fill: toneColor(tone),
    };
  });

  const metacritic =
    typeof game.metacritic === "number" && game.metacritic > 0
      ? game.metacritic
      : null;

  const statCards = [
    {
      key: "metacritic",
      label: copy.metacritic,
      value: metacritic ? String(metacritic) : "—",
      hint: metacritic && metacritic >= 75 ? "Top tier" : undefined,
    },
    {
      key: "community",
      label: copy.community,
      value: game.rating > 0 ? `${game.rating.toFixed(1)} / 5` : "—",
      hint: game.ratings_count
        ? formatCompactNumber(game.ratings_count, locale)
        : undefined,
    },
    {
      key: "popularity",
      label: copy.popularity,
      value: formatCompactNumber(game.added, locale),
      hint: game.playtime > 0 ? `${game.playtime}h avg` : undefined,
    },
    {
      key: "achievements",
      label: achievementsLabel,
      value:
        game.achievements_count > 0 ? String(game.achievements_count) : "—",
      hint:
        game.reddit_count > 0
          ? `${formatCompactNumber(game.reddit_count, locale)} Reddit`
          : undefined,
    },
  ];

  return (
    <section
      aria-labelledby="game-metrics-heading"
      className="rounded-2xl border border-[var(--color-border)]/30 bg-gradient-to-br from-[var(--color-surface-elevated)]/80 via-[var(--color-surface-elevated)]/40 to-black/40 p-5 shadow-[var(--shadow-card)] backdrop-blur-md sm:p-6"
    >
      <h2
        id="game-metrics-heading"
        className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-text-accent)]"
      >
        {copy.title}
      </h2>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <article
            key={card.key}
            className="group relative overflow-hidden rounded-xl border border-[var(--color-border)]/25 bg-black/30 p-4 transition hover:border-[var(--color-brand-primary)] hover:bg-[var(--color-brand-primary)]/90"
          >
            <span className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full bg-[var(--color-brand-soft)] opacity-40 blur-2xl transition group-hover:opacity-80" />
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-muted)] transition group-hover:text-[var(--color-text-inverse)]">
              {card.label}
            </p>
            <p className="mt-2 font-[family-name:var(--font-family-display)] text-3xl font-bold leading-none text-[var(--color-text-primary)] transition group-hover:text-[var(--color-text-inverse)]">
              {card.value}
            </p>
            {card.hint ? (
              <p className="mt-1 text-xs text-[var(--color-text-primary)]/65 transition group-hover:text-[var(--color-text-inverse)]/80">
                {card.hint}
              </p>
            ) : null}
          </article>
        ))}
      </section>

      {chartData.length > 0 ? (
        <section className="mt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
            {copy.ratingsBreakdown}
          </p>
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-56 w-full [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-[color-mix(in_srgb,var(--color-brand-primary)_8%,transparent)]"
            initialDimension={{ width: 640, height: 224 }}
          >
            <BarChart data={chartData} margin={{ left: 4, right: 8, top: 8 }}>
              <CartesianGrid vertical={false} strokeDasharray="4 4" />
              <XAxis
                dataKey="label"
                tickLine={false}
                axisLine={false}
                tick={{ fill: "var(--color-text-muted)", fontSize: 11 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v}%`}
                domain={[0, 100]}
                tick={{ fill: "var(--color-text-muted)", fontSize: 11 }}
              />
              <ChartTooltip
                cursor={{ fill: "color-mix(in srgb, var(--color-brand-primary) 8%, transparent)" }}
                content={({ active, payload }) => (
                  <RatingsTooltipBody
                    active={active}
                    payload={payload}
                    breakdownLabel={copy.ratingsBreakdown}
                  />
                )}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={48} />
            </BarChart>
          </ChartContainer>
        </section>
      ) : null}
    </section>
  );
};
