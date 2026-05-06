"use client";

import { useMemo, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";

type StoreAnalyticsRecord = {
  store: string;
  overdue: number;
  escalated: number;
  avgResolutionHours: number;
  responseRate: number;
};

type CategoryRiskRecord = {
  category: string;
  atRisk: number;
  overdue: number;
  tone: "teal" | "amber" | "rose" | "violet";
};

type StaffActivityRecord = {
  employee: string;
  store: string;
  actions: number;
  averageResponseMinutes: number;
  escalations: number;
};

type ResolutionStageRecord = {
  label: string;
  value: number;
  tone: string;
};

const storeAnalytics: StoreAnalyticsRecord[] = [
  {
    store: "Downtown Metro",
    overdue: 8,
    escalated: 3,
    avgResolutionHours: 6.4,
    responseRate: 92,
  },
  {
    store: "Westside Plaza",
    overdue: 4,
    escalated: 1,
    avgResolutionHours: 4.1,
    responseRate: 96,
  },
  {
    store: "Harbor Point",
    overdue: 2,
    escalated: 1,
    avgResolutionHours: 3.8,
    responseRate: 94,
  },
  {
    store: "Sunrise Mall",
    overdue: 5,
    escalated: 2,
    avgResolutionHours: 7.1,
    responseRate: 88,
  },
  {
    store: "Northside Market",
    overdue: 3,
    escalated: 1,
    avgResolutionHours: 5.2,
    responseRate: 90,
  },
];

const categoryRisk: CategoryRiskRecord[] = [
  { category: "Dairy", atRisk: 18, overdue: 4, tone: "amber" },
  { category: "Fresh Produce", atRisk: 14, overdue: 5, tone: "rose" },
  { category: "Bakery", atRisk: 11, overdue: 3, tone: "teal" },
  { category: "Meat", atRisk: 9, overdue: 4, tone: "violet" },
  { category: "Ready Meals", atRisk: 7, overdue: 2, tone: "amber" },
];

const staffActivity: StaffActivityRecord[] = [
  {
    employee: "Tom Baker",
    store: "Downtown Metro",
    actions: 34,
    averageResponseMinutes: 19,
    escalations: 1,
  },
  {
    employee: "Mike Chen",
    store: "Westside Plaza",
    actions: 28,
    averageResponseMinutes: 16,
    escalations: 0,
  },
  {
    employee: "Emily Davis",
    store: "Harbor Point",
    actions: 24,
    averageResponseMinutes: 14,
    escalations: 2,
  },
  {
    employee: "Ana Martinez",
    store: "Sunrise Mall",
    actions: 22,
    averageResponseMinutes: 21,
    escalations: 2,
  },
];

const resolutionStages: ResolutionStageRecord[] = [
  { label: "Warned", value: 58, tone: "#3b82f6" },
  { label: "Reviewed", value: 46, tone: "#8b5cf6" },
  { label: "Resolved", value: 39, tone: "#22c55e" },
  { label: "Escalated", value: 11, tone: "#ef4444" },
];

function toneClass(tone: CategoryRiskRecord["tone"]) {
  return {
    teal: "bg-teal-100 text-brand-strong",
    amber: "bg-amber-100 text-status-warning",
    rose: "bg-rose-100 text-status-critical",
    violet: "bg-violet-100 text-status-violet",
  }[tone];
}

type AnalyticsPageProps = {
  locale: Locale;
  messages: Messages;
};

export function AnalyticsPage({ locale, messages }: AnalyticsPageProps) {
  const copy = messages.analytics;
  const [storeFilter, setStoreFilter] = useState(copy.filters.allStores);
  const [periodFilter, setPeriodFilter] = useState(copy.filters.period30d);

  const storeOptions = useMemo(
    () => [copy.filters.allStores, ...storeAnalytics.map((item) => item.store)],
    [copy.filters.allStores],
  );

  const periodOptions = [
    copy.filters.period7d,
    copy.filters.period30d,
    copy.filters.period90d,
  ];

  const filteredStores = useMemo(() => {
    if (storeFilter === copy.filters.allStores) {
      return storeAnalytics;
    }

    return storeAnalytics.filter((item) => item.store === storeFilter);
  }, [copy.filters.allStores, storeFilter]);

  const totalOverdue = filteredStores.reduce((sum, item) => sum + item.overdue, 0);
  const totalEscalated = filteredStores.reduce((sum, item) => sum + item.escalated, 0);
  const avgResolutionTime = (
    filteredStores.reduce((sum, item) => sum + item.avgResolutionHours, 0) /
    filteredStores.length
  ).toFixed(1);
  const avgResponseRate = Math.round(
    filteredStores.reduce((sum, item) => sum + item.responseRate, 0) / filteredStores.length,
  );
  const highestOverdue = Math.max(...storeAnalytics.map((item) => item.overdue));
  const highestCategoryRisk = Math.max(...categoryRisk.map((item) => item.atRisk));
  const maxActions = Math.max(...staffActivity.map((item) => item.actions));

  return (
    <AppShell
      activePath={`/${locale}/analytics`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <article className="card-surface mb-3 p-4">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="text-2xl font-semibold">{copy.title}</h3>
              <p className="mt-1 text-sm text-ink-700">{copy.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <select
                value={storeFilter}
                onChange={(event) => setStoreFilter(event.target.value)}
                className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
              >
                {storeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>

              <select
                value={periodFilter}
                onChange={(event) => setPeriodFilter(event.target.value)}
                className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
              >
                {periodOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </article>

        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-4">
          <article className="card-surface p-4">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.metrics.avgResolutionTime}
            </div>
            <div className="mt-2 text-[2rem] font-bold text-ink-900">{avgResolutionTime}h</div>
            <div className="mt-1 text-sm text-ink-700">{periodFilter}</div>
          </article>

          <article className="card-surface p-4">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.metrics.overdueCases}
            </div>
            <div className="mt-2 text-[2rem] font-bold text-status-critical">{totalOverdue}</div>
            <div className="mt-1 text-sm text-ink-700">{copy.metrics.overdueHint}</div>
          </article>

          <article className="card-surface p-4">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.metrics.escalatedCases}
            </div>
            <div className="mt-2 text-[2rem] font-bold text-status-violet">{totalEscalated}</div>
            <div className="mt-1 text-sm text-ink-700">{copy.metrics.escalatedHint}</div>
          </article>

          <article className="card-surface p-4">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.metrics.responseRate}
            </div>
            <div className="mt-2 text-[2rem] font-bold text-brand-strong">{avgResponseRate}%</div>
            <div className="mt-1 text-sm text-ink-700">{copy.metrics.responseHint}</div>
          </article>
        </div>

        <div className="mt-3 grid gap-3 2xl:grid-cols-[1.15fr_0.85fr]">
          <article className="card-surface p-4">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">{copy.storeRisk.title}</h3>
            </div>

            <div className="space-y-3">
              {filteredStores.map((item) => (
                <div key={item.store} className="rounded-[18px] bg-app-subtle p-3.5">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="font-semibold text-ink-900">{item.store}</div>
                    <div className="text-sm text-ink-700">
                      {copy.storeRisk.avgResolution}: {item.avgResolutionHours}h
                    </div>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-status-warning via-status-violet to-status-critical"
                      style={{ width: `${(item.overdue / highestOverdue) * 100}%` }}
                    />
                  </div>

                  <div className="mt-2 grid gap-3 text-sm text-ink-700 sm:grid-cols-3">
                    <div>
                      <span className="font-semibold text-status-critical">{item.overdue}</span>{" "}
                      {copy.storeRisk.overdue}
                    </div>
                    <div>
                      <span className="font-semibold text-status-violet">{item.escalated}</span>{" "}
                      {copy.storeRisk.escalated}
                    </div>
                    <div>
                      <span className="font-semibold text-brand-strong">{item.responseRate}%</span>{" "}
                      {copy.storeRisk.responseRate}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="card-surface p-4">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">{copy.resolutionFunnel.title}</h3>
            </div>

            <div className="space-y-3">
              {resolutionStages.map((item) => (
                <div key={item.label} className="grid gap-2">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-ink-900">
                      {
                        {
                          Warned: copy.resolutionFunnel.warned,
                          Reviewed: copy.resolutionFunnel.reviewed,
                          Resolved: copy.resolutionFunnel.resolved,
                          Escalated: copy.resolutionFunnel.escalated,
                        }[item.label]
                      }
                    </span>
                    <span className="text-ink-700">{item.value}</span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${(item.value / resolutionStages[0].value) * 100}%`,
                        background: item.tone,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-3 grid gap-3 xl:grid-cols-[1fr_1fr]">
          <article className="card-surface p-4">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">{copy.categoryRisk.title}</h3>
            </div>

            <div className="space-y-3">
              {categoryRisk.map((item) => (
                <div
                  key={item.category}
                  className="grid items-center gap-3 rounded-[18px] bg-app-subtle px-4 py-3.5 md:grid-cols-[160px_minmax(0,1fr)_86px]"
                >
                  <div className="font-semibold text-ink-900">{item.category}</div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-active to-status-warning"
                      style={{ width: `${(item.atRisk / highestCategoryRisk) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-end">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${toneClass(item.tone)}`}>
                      {item.atRisk} / {item.overdue}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="card-surface p-4">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">{copy.staffActivity.title}</h3>
            </div>

            <div className="space-y-3">
              {staffActivity.map((item) => (
                <div key={item.employee} className="rounded-[18px] bg-app-subtle p-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-semibold text-ink-900">{item.employee}</div>
                      <div className="mt-1 text-sm text-ink-700">{item.store}</div>
                    </div>
                    <div className="text-sm text-ink-700">
                      {copy.staffActivity.actions}:{" "}
                      <span className="font-semibold text-ink-900">{item.actions}</span>
                    </div>
                  </div>

                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-active to-teal-300"
                      style={{ width: `${(item.actions / maxActions) * 100}%` }}
                    />
                  </div>

                  <div className="mt-2 grid gap-3 text-sm text-ink-700 sm:grid-cols-2">
                    <div>
                      {copy.staffActivity.avgResponse}:{" "}
                      <span className="font-semibold text-ink-900">
                        {item.averageResponseMinutes} {copy.staffActivity.minutes}
                      </span>
                    </div>
                    <div>
                      {copy.staffActivity.escalations}:{" "}
                      <span className="font-semibold text-ink-900">{item.escalations}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </AppShell>
  );
}
