"use client";

import { useMemo, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";

type ActivityType =
  | "escalated"
  | "action_taken"
  | "batch_updated"
  | "notification_sent"
  | "status_changed"
  | "batch_created"
  | "product_created"
  | "store_created";

type ActivityLogRecord = {
  id: string;
  timestamp: string;
  type: ActivityType;
  description: string;
  user: string;
  store: string;
  changes: string;
};

const activityRecords: ActivityLogRecord[] = [
  {
    id: "log-001",
    timestamp: "Apr 22, 2026 12:30 PM",
    type: "escalated",
    description: "Escalated missing chicken breast batch for investigation",
    user: "Ana Martinez",
    store: "Sunrise Mall",
    changes: "—",
  },
  {
    id: "log-002",
    timestamp: "Apr 22, 2026 10:00 AM",
    type: "action_taken",
    description: "Removed Mixed Salad Pack from shelves - expired",
    user: "Tom Baker",
    store: "Downtown Metro",
    changes: "—",
  },
  {
    id: "log-003",
    timestamp: "Apr 21, 2026 7:00 PM",
    type: "batch_updated",
    description: "Checked Cheddar Cheese - all items OK",
    user: "Emily Davis",
    store: "Harbor Point",
    changes: "—",
  },
  {
    id: "log-004",
    timestamp: "Apr 21, 2026 1:15 PM",
    type: "escalated",
    description: "Escalated Greek Yogurt batch - large quantity expiring soon",
    user: "Emily Davis",
    store: "Harbor Point",
    changes: "—",
  },
  {
    id: "log-005",
    timestamp: "Apr 21, 2026 11:00 AM",
    type: "notification_sent",
    description: "Expiry warning sent to Tom Baker via Telegram",
    user: "System",
    store: "Downtown Metro",
    changes: "—",
  },
  {
    id: "log-006",
    timestamp: "Apr 20, 2026 5:32 PM",
    type: "action_taken",
    description: "Applied discount action on Fresh Chicken Breast batch",
    user: "Mike Chen",
    store: "Westside Plaza",
    changes: "—",
  },
  {
    id: "log-007",
    timestamp: "Apr 20, 2026 5:30 PM",
    type: "status_changed",
    description: "Status changed from pending to reviewed",
    user: "Mike Chen",
    store: "Westside Plaza",
    changes: "pending → reviewed",
  },
  {
    id: "log-008",
    timestamp: "Apr 10, 2026 12:00 PM",
    type: "batch_created",
    description: "Created batch for Organic Whole Milk 1L (48 pcs)",
    user: "Sarah Johnson",
    store: "Downtown Metro",
    changes: "—",
  },
  {
    id: "log-009",
    timestamp: "Apr 1, 2026 2:00 PM",
    type: "product_created",
    description: "Created product Sparkling Water 500ml",
    user: "Sarah Johnson",
    store: "—",
    changes: "—",
  },
  {
    id: "log-010",
    timestamp: "Mar 15, 2026 12:00 PM",
    type: "store_created",
    description: "Created new store Sunrise Mall",
    user: "Sarah Johnson",
    store: "Sunrise Mall",
    changes: "—",
  },
];

function activityTypeClass(type: ActivityType) {
  const map: Record<ActivityType, string> = {
    escalated: "bg-rose-50 text-status-critical",
    action_taken: "bg-emerald-50 text-status-success",
    batch_updated: "bg-violet-50 text-status-violet",
    notification_sent: "bg-amber-50 text-status-warning",
    status_changed: "bg-orange-50 text-orange-600",
    batch_created: "bg-blue-50 text-status-info",
    product_created: "bg-blue-50 text-[#2d63ff]",
    store_created: "bg-cyan-50 text-[#0e8bb8]",
  };

  return `inline-flex rounded-lg px-3 py-1 text-xs font-semibold ${map[type]}`;
}

function translateType(copy: Messages["activityLog"], type: ActivityType) {
  return {
    escalated: copy.types.escalated,
    action_taken: copy.types.actionTaken,
    batch_updated: copy.types.batchUpdated,
    notification_sent: copy.types.notificationSent,
    status_changed: copy.types.statusChanged,
    batch_created: copy.types.batchCreated,
    product_created: copy.types.productCreated,
    store_created: copy.types.storeCreated,
  }[type];
}

type ActivityLogPageProps = {
  locale: Locale;
  messages: Messages;
};

export function ActivityLogPage({ locale, messages }: ActivityLogPageProps) {
  const copy = messages.activityLog;
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState(copy.filters.allActionTypes);

  const typeOptions = [
    copy.filters.allActionTypes,
    copy.types.batchCreated,
    copy.types.notificationSent,
    copy.types.statusChanged,
    copy.types.actionTaken,
    copy.types.escalated,
    copy.types.batchUpdated,
    copy.types.productCreated,
    copy.types.storeCreated,
  ];

  const filteredRecords = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return activityRecords.filter((record) => {
      const matchesSearch =
        normalizedSearch === "" ||
        record.description.toLowerCase().includes(normalizedSearch) ||
        record.user.toLowerCase().includes(normalizedSearch) ||
        record.store.toLowerCase().includes(normalizedSearch) ||
        record.timestamp.toLowerCase().includes(normalizedSearch);

      const translatedType = translateType(copy, record.type);
      const matchesType =
        typeFilter === copy.filters.allActionTypes || translatedType === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [copy, search, typeFilter]);

  return (
    <AppShell
      activePath={`/${locale}/activity-log`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <article className="card-surface min-w-0 overflow-hidden p-3.5">
          <div className="mb-5">
            <h3 className="text-2xl font-semibold">{copy.auditTrailTitle}</h3>
            <p className="mt-1 text-sm text-ink-700">
              {filteredRecords.length} {copy.records}
            </p>
          </div>

          <div className="mb-5 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,384px)_176px]">
            <label className="flex min-w-0 items-center gap-3 rounded-2xl border border-app-border bg-white px-4 py-3 text-ink-500">
              <span>{messages.appShell.searchLabel}</span>
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={copy.searchPlaceholder}
                className="min-w-0 flex-1 border-none bg-transparent p-0 text-sm shadow-none ring-0 placeholder:text-ink-500 focus:ring-0"
              />
            </label>

            <select
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
            >
              {typeOptions.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-app-border">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-app-border bg-white">
                <thead className="bg-white">
                  <tr className="text-left text-xs font-medium text-ink-700">
                    <th className="px-5 py-4">{copy.table.timestamp}</th>
                    <th className="px-5 py-4">{copy.table.action}</th>
                    <th className="px-5 py-4">{copy.table.description}</th>
                    <th className="px-5 py-4">{copy.table.user}</th>
                    <th className="px-5 py-4">{copy.table.store}</th>
                    <th className="px-5 py-4">{copy.table.changes}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border text-sm">
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-app-subtle/70">
                      <td className="px-5 py-4 text-ink-700">{record.timestamp}</td>
                      <td className="px-5 py-4">
                        <span className={activityTypeClass(record.type)}>
                          {translateType(copy, record.type)}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-ink-900">{record.description}</td>
                      <td className="px-5 py-4 font-medium text-ink-900">{record.user}</td>
                      <td className="px-5 py-4 text-ink-700">{record.store}</td>
                      <td className="px-5 py-4">
                        {record.changes === "pending → reviewed" ? (
                          <span className="font-medium text-status-critical">
                            pending → <span className="text-status-success">reviewed</span>
                          </span>
                        ) : (
                          <span className="text-ink-700">{record.changes}</span>
                        )}
                      </td>
                    </tr>
                  ))}

                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-10 text-center text-ink-700">
                        {copy.empty}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        </article>
      </section>
    </AppShell>
  );
}
