"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";
import {
  type BatchAction,
  type BatchStatus,
  batchDetails,
  batchRecords,
} from "./batches-data";

function statusStyles(status: BatchStatus) {
  const map: Record<BatchStatus, string> = {
    new: "border-blue-200 bg-blue-50 text-status-info",
    pending: "border-amber-200 bg-amber-50 text-amber-700",
    reviewed: "border-violet-200 bg-violet-50 text-status-violet",
    discussionRequired: "border-orange-200 bg-orange-50 text-orange-600",
    completed: "border-emerald-200 bg-emerald-50 text-status-success",
    overdue: "border-rose-200 bg-rose-50 text-status-critical",
  };

  return map[status];
}

function actionStyles(action: BatchAction) {
  const map: Record<Exclude<BatchAction, "none">, string> = {
    discounted: "bg-teal-50 text-brand-strong",
    removed: "bg-rose-50 text-status-critical",
    checkedOk: "bg-emerald-50 text-status-success",
  };

  if (action === "none") {
    return "text-ink-500";
  }

  return `inline-flex rounded-xl px-3 py-1 text-sm font-semibold ${map[action]}`;
}

function translateStatus(copy: Messages["batches"], status: BatchStatus) {
  return {
    new: copy.statuses.new,
    pending: copy.statuses.pending,
    reviewed: copy.statuses.reviewed,
    discussionRequired: copy.statuses.discussionRequired,
    completed: copy.statuses.completed,
    overdue: copy.statuses.overdue,
  }[status];
}

function translateAction(copy: Messages["batches"], action: BatchAction) {
  return {
    none: "—",
    discounted: copy.actions.discounted,
    removed: copy.actions.removed,
    checkedOk: copy.actions.checkedOk,
  }[action];
}

type BatchesPageProps = {
  locale: Locale;
  messages: Messages;
};

export function BatchesPage({ locale, messages }: BatchesPageProps) {
  const copy = messages.batches;
  const [search, setSearch] = useState("");
  const [storeFilter, setStoreFilter] = useState(copy.storeAll);
  const [statusFilter, setStatusFilter] = useState(copy.statusAll);

  const stores = useMemo(
    () => [copy.storeAll, ...new Set(batchRecords.map((batch) => batch.store))],
    [copy.storeAll],
  );

  const statuses = useMemo(
    () => [
      copy.statusAll,
      copy.statuses.new,
      copy.statuses.pending,
      copy.statuses.reviewed,
      copy.statuses.discussionRequired,
      copy.statuses.completed,
      copy.statuses.overdue,
    ],
    [copy.statusAll, copy.statuses],
  );

  const filteredRecords = useMemo(() => {
    return batchRecords.filter((batch) => {
      const normalizedSearch = search.trim().toLowerCase();
      const matchesSearch =
        normalizedSearch === "" ||
        batch.product.toLowerCase().includes(normalizedSearch) ||
        batch.store.toLowerCase().includes(normalizedSearch) ||
        batch.category.toLowerCase().includes(normalizedSearch);

      const matchesStore =
        storeFilter === copy.storeAll || batch.store === storeFilter;

      const translatedStatusLabel = translateStatus(copy, batch.status);
      const matchesStatus =
        statusFilter === copy.statusAll || translatedStatusLabel === statusFilter;

      return matchesSearch && matchesStore && matchesStatus;
    });
  }, [copy, search, statusFilter, storeFilter]);

  return (
    <AppShell
      activePath={`/${locale}/batches`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <article className="card-surface min-w-0 overflow-hidden p-5">
          <div className="mb-5">
            <h3 className="text-2xl font-semibold">{copy.registryTitle}</h3>
            <p className="mt-1 text-sm text-ink-700">
              {filteredRecords.length} {copy.records}
            </p>
          </div>

          <div className="mb-5 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_140px_160px]">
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
              value={storeFilter}
              onChange={(event) => setStoreFilter(event.target.value)}
              className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
            >
              {stores.map((store) => (
                <option key={store} value={store}>
                  {store}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-app-border">
              <thead>
                <tr className="text-left text-xs font-bold uppercase tracking-[0.06em] text-ink-700">
                  <th className="px-3 py-4">{copy.table.product}</th>
                  <th className="px-3 py-4">{copy.table.store}</th>
                  <th className="px-3 py-4">{copy.table.qty}</th>
                  <th className="px-3 py-4">{copy.table.expiry}</th>
                  <th className="px-3 py-4">{copy.table.delivery}</th>
                  <th className="px-3 py-4">{copy.table.notified}</th>
                  <th className="px-3 py-4">{copy.table.status}</th>
                  <th className="px-3 py-4">{copy.table.action}</th>
                  <th className="px-3 py-4">{copy.table.flags}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-app-border text-sm">
                {filteredRecords.map((batch) => (
                  <tr key={batch.id} className="hover:bg-app-subtle/70">
                    <td className="px-3 py-4">
                      <div className="font-semibold">{batch.product}</div>
                      <div className="mt-1 text-xs text-ink-500">{batch.category}</div>
                    </td>
                    <td className="px-3 py-4 text-ink-900">{batch.store}</td>
                    <td className="px-3 py-4 text-ink-900">{batch.quantity}</td>
                    <td className="px-3 py-4">
                      <div
                        className={`font-semibold ${
                          batch.status === "overdue" ? "text-status-critical" : "text-amber-600"
                        }`}
                      >
                        {batch.expiry}
                      </div>
                      <div className="mt-1 text-xs text-ink-500">{batch.expiryHint}</div>
                    </td>
                    <td className="px-3 py-4 text-ink-700">{batch.delivery}</td>
                    <td className="px-3 py-4 text-ink-700">{batch.notified}</td>
                    <td className="px-3 py-4">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-sm font-semibold ${statusStyles(
                          batch.status,
                        )}`}
                      >
                        {translateStatus(copy, batch.status)}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <span className={actionStyles(batch.action)}>
                        {translateAction(copy, batch.action)}
                      </span>
                    </td>
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-2">
                        {batch.flagged ? (
                          <span className="inline-flex text-orange-500" aria-label="Flagged">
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
                              <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                          </span>
                        ) : null}
                        {batch.escalated ? (
                          <span className="inline-flex text-status-critical" aria-label="Escalated">
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 24 24"
                              className="h-4 w-4"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M12 3 2 20h20L12 3Z" />
                              <path d="M12 9v4" />
                              <path d="M12 17h.01" />
                            </svg>
                          </span>
                        ) : null}
                        <Link
                          href={`/${locale}/batches/${batch.id}`}
                          className="inline-flex text-ink-700 transition hover:text-brand-strong"
                          aria-label="View batch details"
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
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-3 py-10 text-center text-ink-700">
                      {copy.empty}
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </AppShell>
  );
}

export { batchDetails };
