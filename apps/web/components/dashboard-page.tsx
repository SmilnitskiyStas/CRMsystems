import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";

type MetricCard = {
  label: string;
  value: string;
  tone: "teal" | "blue" | "violet" | "amber" | "rose" | "red";
  trend?: string;
};

type StoreRisk = {
  store: string;
  pending: number;
  reviewed: number;
  overdue: number;
};

type CaseStatus = {
  label: string;
  value: number;
  tone: string;
};

type ActionStat = {
  label: string;
  ratio: number;
};

type UrgentItem = {
  product: string;
  store: string;
  date: string;
  status: "Overdue" | "Pending" | "Escalated";
};

type ActivityItem = {
  title: string;
  meta: string;
  tone: "rose" | "teal" | "violet" | "amber";
};

const metrics: MetricCard[] = [
  { label: "Total Stores", value: "05", tone: "teal", trend: "+1 this month" },
  { label: "Total Products", value: "128", tone: "blue", trend: "+12 synced" },
  { label: "Active Batches", value: "13", tone: "violet" },
  { label: "Pending Checks", value: "08", tone: "amber", trend: "-2 vs yesterday" },
  { label: "Overdue", value: "03", tone: "rose", trend: "Needs attention" },
  { label: "Escalated", value: "02", tone: "red" },
];

const riskByStore: StoreRisk[] = [
  { store: "Downtown Metro", pending: 2, reviewed: 1, overdue: 3 },
  { store: "Westside Plaza", pending: 1, reviewed: 2, overdue: 1 },
  { store: "Harbor Point", pending: 1, reviewed: 1, overdue: 0 },
  { store: "Sunrise Mall", pending: 2, reviewed: 0, overdue: 1 },
];

const casesByStatus: CaseStatus[] = [
  { label: "Pending", value: 22, tone: "#3b82f6" },
  { label: "Overdue", value: 14, tone: "#ef4444" },
  { label: "Reviewed", value: 18, tone: "#8b5cf6" },
  { label: "Discussion Required", value: 9, tone: "#f59e0b" },
  { label: "Completed", value: 37, tone: "#22c55e" },
];

const actions: ActionStat[] = [
  { label: "Discounted", ratio: 0.92 },
  { label: "Removed", ratio: 0.88 },
  { label: "Checked OK", ratio: 0.74 },
  { label: "Left on Shelf", ratio: 0.46 },
  { label: "Not Found", ratio: 0.21 },
];

const urgentItems: UrgentItem[] = [
  {
    product: "Mixed Salad Pack 250g",
    store: "Downtown Metro",
    date: "Apr 22",
    status: "Overdue",
  },
  {
    product: "Organic Whole Milk 1L",
    store: "Westside Plaza",
    date: "Apr 23",
    status: "Pending",
  },
  {
    product: "Fresh Chicken Breast 500g",
    store: "Sunrise Mall",
    date: "Apr 23",
    status: "Escalated",
  },
  {
    product: "Greek Yogurt 200g",
    store: "Harbor Point",
    date: "Apr 24",
    status: "Pending",
  },
];

const recentActivity: ActivityItem[] = [
  {
    title: "Escalated missing chicken breast batch for investigation",
    meta: "Ana Martinez - Apr 22, 12:30 PM",
    tone: "rose",
  },
  {
    title: "Removed Mixed Salad Pack from shelves due to expiry",
    meta: "Tom Baker - Apr 22, 10:00 AM",
    tone: "teal",
  },
  {
    title: "Checked Cheddar Cheese Block batch and marked all items OK",
    meta: "Emily Davis - Apr 21, 7:00 PM",
    tone: "violet",
  },
  {
    title: "Expiry warning sent to Tom Baker via Telegram",
    meta: "System - Apr 21, 11:00 AM",
    tone: "amber",
  },
];

function statusClass(status: UrgentItem["status"]) {
  if (status === "Overdue") {
    return "status-pill-critical";
  }

  if (status === "Escalated") {
    return "status-pill-escalated";
  }

  return "status-pill-warning";
}

function toneClasses(tone: MetricCard["tone"]) {
  const map = {
    teal: "border-[5px] border-brand-active bg-teal-100",
    blue: "border-[5px] border-status-info bg-blue-100",
    violet: "border-[5px] border-status-violet bg-violet-100",
    amber: "border-[5px] border-status-warning bg-amber-100",
    rose: "border-[5px] border-status-rose bg-rose-100",
    red: "border-[5px] border-status-critical bg-red-100",
  };

  return map[tone];
}

function timelineTone(tone: ActivityItem["tone"]) {
  const map = {
    rose: "bg-status-rose",
    teal: "bg-brand-active",
    violet: "bg-status-violet",
    amber: "bg-status-warning",
  };

  return map[tone];
}

type DashboardPageProps = {
  locale: Locale;
  messages: Messages;
};

export function DashboardPage({ locale, messages }: DashboardPageProps) {
  const dashboard = messages.dashboard;
  const highestStack = Math.max(
    ...riskByStore.map((item) => item.pending + item.reviewed + item.overdue),
  );
  const totalCases = casesByStatus.reduce((sum, item) => sum + item.value, 0);
  const donutStops = casesByStatus
    .map((item, index) => {
      const before = casesByStatus
        .slice(0, index)
        .reduce((sum, entry) => sum + entry.value, 0);
      const from = (before / totalCases) * 360;
      const to = ((before + item.value) / totalCases) * 360;

      return `${item.tone} ${from}deg ${to}deg`;
    })
    .join(", ");

  return (
    <AppShell activePath={`/${locale}`} locale={locale} messages={messages.appShell}>
      <section className="px-3.5 py-3.5 md:px-3.5">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="status-pill-critical">{dashboard.criticalZones}</span>
          <span className="status-pill-warning">{dashboard.warningZones}</span>
          <button
            type="button"
            className="btn-primary"
          >
            {dashboard.reviewUrgent}
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-6">
          {metrics.map((metric) => (
            <article key={metric.label} className="card-surface p-5">
              <div className="flex items-center justify-between gap-4 text-[13px] font-bold uppercase tracking-[0.06em] text-ink-700">
                <span>
                  {{
                    "Total Stores": dashboard.metrics.totalStores,
                    "Total Products": dashboard.metrics.totalProducts,
                    "Active Batches": dashboard.metrics.activeBatches,
                    "Pending Checks": dashboard.metrics.pendingChecks,
                    Overdue: dashboard.metrics.overdue,
                    Escalated: dashboard.metrics.escalated,
                  }[metric.label]}
                </span>
                <span className={`h-4 w-4 rounded-full ${toneClasses(metric.tone)}`} />
              </div>
              <div className="mt-3 text-[2.1rem] font-bold">{metric.value}</div>
              <div className="min-h-6 text-sm text-brand-strong">
                {{
                  "+1 this month": dashboard.metrics.trendStores,
                  "+12 synced": dashboard.metrics.trendProducts,
                  "-2 vs yesterday": dashboard.metrics.trendPending,
                  "Needs attention": dashboard.metrics.trendOverdue,
                }[metric.trend ?? ""] ?? " "}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 grid gap-4 2xl:grid-cols-[1.2fr_1fr_1fr]">
          <article className="card-surface p-5">
            <div className="mb-5">
              <h3 className="text-xl font-semibold">{dashboard.riskByStore.title}</h3>
            </div>

            <div className="grid min-h-[260px] grid-cols-2 items-end gap-4 pt-4 md:grid-cols-4">
              {riskByStore.map((item) => {
                const total = item.pending + item.reviewed + item.overdue;
                const height = `${(total / highestStack) * 100}%`;

                return (
                  <div key={item.store} className="flex h-full flex-col items-center gap-3">
                    <div className="flex h-[200px] items-end">
                      <div
                        className="flex min-h-6 w-[72px] flex-col-reverse overflow-hidden rounded-t-[18px] rounded-b-[10px] bg-slate-100 shadow-[inset_0_0_0_1px_rgba(15,23,42,0.04)]"
                        style={{ height }}
                      >
                        <div
                          className="bg-status-critical"
                          style={{ height: `${(item.overdue / total) * 100}%` }}
                        />
                        <div
                          className="bg-status-violet"
                          style={{ height: `${(item.reviewed / total) * 100}%` }}
                        />
                        <div
                          className="bg-status-info"
                          style={{ height: `${(item.pending / total) * 100}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-center text-sm text-ink-700">{item.store}</div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap gap-5 text-sm text-ink-700">
              <span className="inline-flex items-center gap-2">
                <i className="h-2.5 w-2.5 rounded-full bg-status-info" />
                {dashboard.riskByStore.legendPending}
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="h-2.5 w-2.5 rounded-full bg-status-violet" />
                {dashboard.riskByStore.legendReviewed}
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="h-2.5 w-2.5 rounded-full bg-status-critical" />
                {dashboard.riskByStore.legendOverdue}
              </span>
            </div>
          </article>

          <article className="card-surface p-5">
            <div className="mb-5">
              <h3 className="text-xl font-semibold">{dashboard.casesByStatus.title}</h3>
            </div>

            <div className="grid items-center gap-5 lg:grid-cols-[220px_1fr] 2xl:grid-cols-1 2xl:justify-items-center 3xl:grid-cols-[220px_1fr]">
              <div
                className="relative h-[220px] w-[220px] rounded-full"
                style={{ background: `conic-gradient(${donutStops})` }}
              >
                <div className="absolute inset-6 rounded-full bg-white" />
                <div className="absolute inset-0 z-10 grid place-items-center text-center">
                  <div>
                    <strong className="block text-[2rem]">{totalCases}</strong>
                    <span className="text-ink-700">{dashboard.casesByStatus.cases}</span>
                  </div>
                </div>
              </div>

              <div className="flex w-full flex-col gap-3">
                {casesByStatus.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-[16px] bg-app-subtle px-4 py-3"
                  >
                    <span className="inline-flex items-center gap-3 text-ink-700">
                      <i
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: item.tone }}
                      />
                      {{
                        Pending: dashboard.casesByStatus.pending,
                        Overdue: dashboard.casesByStatus.overdue,
                        Reviewed: dashboard.casesByStatus.reviewed,
                        "Discussion Required": dashboard.casesByStatus.discussionRequired,
                        Completed: dashboard.casesByStatus.completed,
                      }[item.label]}
                    </span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="card-surface p-5">
            <div className="mb-5">
              <h3 className="text-xl font-semibold">{dashboard.actions.title}</h3>
            </div>

            <div className="flex flex-col gap-4">
              {actions.map((action) => (
                <div
                  key={action.label}
                  className="grid items-center gap-3 md:grid-cols-[110px_minmax(0,1fr)_48px]"
                >
                  <div className="text-sm text-ink-700">
                    {{
                      Discounted: dashboard.actions.discounted,
                      Removed: dashboard.actions.removed,
                      "Checked OK": dashboard.actions.checkedOk,
                      "Left on Shelf": dashboard.actions.leftOnShelf,
                      "Not Found": dashboard.actions.notFound,
                    }[action.label]}
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-active to-teal-300"
                      style={{ width: `${action.ratio * 100}%` }}
                    />
                  </div>
                  <div className="text-sm text-ink-700">{Math.round(action.ratio * 100)}%</div>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-[1.15fr_1fr]">
          <article className="card-surface p-5">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold">{dashboard.urgentItems.title}</h3>
              </div>
              <button type="button" className="font-semibold text-brand-strong">
                {dashboard.urgentItems.viewAll}
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {urgentItems.map((item) => (
                <div
                  key={`${item.product}-${item.store}`}
                  className="flex flex-col gap-3 rounded-[18px] bg-app-subtle p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="font-semibold">{item.product}</div>
                    <div className="mt-1 text-sm text-ink-700">
                      {item.store} - {item.date}
                    </div>
                  </div>
                  <span className={statusClass(item.status)}>
                    {{
                      Overdue: dashboard.urgentItems.statuses.overdue,
                      Pending: dashboard.urgentItems.statuses.pending,
                      Escalated: dashboard.urgentItems.statuses.escalated,
                    }[item.status]}
                  </span>
                </div>
              ))}
            </div>
          </article>

          <article className="card-surface p-5">
            <div className="mb-4">
              <h3 className="text-xl font-semibold">{dashboard.recentActivity.title}</h3>
            </div>

            <div className="flex flex-col gap-3">
              {recentActivity.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 rounded-[18px] bg-app-subtle p-4"
                >
                  <span className={`mt-1 h-3 w-3 rounded-full ${timelineTone(item.tone)}`} />
                  <div>
                    <div className="font-semibold">{item.title}</div>
                    <div className="mt-1 text-sm text-ink-700">{item.meta}</div>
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
