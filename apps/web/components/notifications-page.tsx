"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";
import {
  notificationRecords,
  type NotificationStatus,
  type NotificationType,
} from "./notifications-data";

function notificationTypeClass(type: NotificationType) {
  const map: Record<NotificationType, string> = {
    escalation: "bg-rose-50 text-status-critical",
    overdue_alert: "bg-rose-50 text-status-critical",
    reminder: "bg-blue-50 text-[#2d63ff]",
    status_update: "bg-emerald-50 text-status-success",
    expiry_warning: "bg-amber-50 text-status-warning",
  };

  return `inline-flex rounded-lg px-3 py-1 text-xs font-semibold ${map[type]}`;
}

function notificationStatusClass(status: NotificationStatus) {
  if (status === "delivered") {
    return "inline-flex items-center gap-2 text-status-success";
  }

  if (status === "failed") {
    return "inline-flex items-center gap-2 text-status-critical";
  }

  return "inline-flex items-center gap-2 text-status-info";
}

function translateNotificationType(copy: Messages["notifications"], type: NotificationType) {
  return {
    escalation: copy.types.escalation,
    overdue_alert: copy.types.overdueAlert,
    reminder: copy.types.reminder,
    status_update: copy.types.statusUpdate,
    expiry_warning: copy.types.expiryWarning,
  }[type];
}

function TelegramIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 4 3 11.53l6.58 2.31L18 7.5l-6.34 7.15.24 5.35 3.2-4.06 4.3 3.06L21 4Z" />
    </svg>
  );
}

function StatusIcon({ status }: { status: NotificationStatus }) {
  if (status === "failed") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9 9l6 6" />
        <path d="m15 9-6 6" />
      </svg>
    );
  }

  return status === "delivered" ? (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.3 2.3 4.7-4.8" />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

type NotificationsPageProps = {
  locale: Locale;
  messages: Messages;
};

export function NotificationsPage({ locale, messages }: NotificationsPageProps) {
  const copy = messages.notifications;
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState(copy.filters.allType);

  const typeOptions = [
    copy.filters.allType,
    copy.types.expiryWarning,
    copy.types.overdueAlert,
    copy.types.escalation,
    copy.types.reminder,
    copy.types.statusUpdate,
  ];

  const filteredRecords = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return notificationRecords.filter((record) => {
      const matchesSearch =
        normalizedSearch === "" ||
        record.recipient.toLowerCase().includes(normalizedSearch) ||
        record.store.toLowerCase().includes(normalizedSearch) ||
        record.product.toLowerCase().includes(normalizedSearch) ||
        record.messagePreview.toLowerCase().includes(normalizedSearch) ||
        record.sentAt.toLowerCase().includes(normalizedSearch);

      const translatedType = translateNotificationType(copy, record.type);
      const matchesType = typeFilter === copy.filters.allType || translatedType === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [copy, search, typeFilter]);

  return (
    <AppShell
      activePath={`/${locale}/notifications`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <article className="card-surface min-w-0 overflow-hidden p-3.5">
          <div className="mb-5">
            <h3 className="text-2xl font-semibold">{copy.historyTitle}</h3>
            <p className="mt-1 text-sm text-ink-700">
              {filteredRecords.length} {copy.records}
            </p>
          </div>

          <div className="mb-5 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,384px)_152px]">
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
                    <th className="px-5 py-4">{copy.table.sentAt}</th>
                    <th className="px-5 py-4">{copy.table.type}</th>
                    <th className="px-5 py-4">{copy.table.channel}</th>
                    <th className="px-5 py-4">{copy.table.recipient}</th>
                    <th className="px-5 py-4">{copy.table.store}</th>
                    <th className="px-5 py-4">{copy.table.product}</th>
                    <th className="px-5 py-4">{copy.table.messagePreview}</th>
                    <th className="px-5 py-4">{copy.table.status}</th>
                    <th className="px-5 py-4" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border text-sm">
                  {filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-app-subtle/70">
                      <td className="px-5 py-4 text-ink-700">{record.sentAt}</td>
                      <td className="px-5 py-4">
                        <span className={notificationTypeClass(record.type)}>
                          {translateNotificationType(copy, record.type)}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-2 text-status-info">
                          <TelegramIcon />
                          <span className="text-ink-900">{copy.channels.telegram}</span>
                        </span>
                      </td>
                      <td className="px-5 py-4 font-medium text-ink-900">{record.recipient}</td>
                      <td className="px-5 py-4 text-ink-700">{record.store}</td>
                      <td className="px-5 py-4 text-ink-900">{record.product}</td>
                      <td className="max-w-[420px] truncate px-5 py-4 text-ink-700">
                        {record.messagePreview}
                      </td>
                      <td className="px-5 py-4">
                        <span className={notificationStatusClass(record.status)}>
                          <StatusIcon status={record.status} />
                          <span>
                            {record.status === "delivered"
                              ? copy.statuses.delivered
                              : record.status === "failed"
                                ? copy.statuses.failed
                                : copy.statuses.sent}
                          </span>
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <Link
                          href={`/${locale}/notifications/${record.id}`}
                          className="inline-flex text-ink-700 transition hover:text-brand-strong"
                          aria-label={copy.actions.openDetails}
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </Link>
                      </td>
                    </tr>
                  ))}

                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-5 py-10 text-center text-ink-700">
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
