"use client";

import Link from "next/link";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";
import { batchRecords, type BatchAction, type BatchRecord, type BatchStatus } from "./batches-data";
import { storeActivityById, type StoreRecord } from "./stores-data";

type StoreDetailPageProps = {
  locale: Locale;
  messages: Messages;
  store: StoreRecord;
};

function statusPillClass(status: BatchStatus) {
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

function translateBatchStatus(copy: Messages["batches"], status: BatchStatus) {
  return {
    new: copy.statuses.new,
    pending: copy.statuses.pending,
    reviewed: copy.statuses.reviewed,
    discussionRequired: copy.statuses.discussionRequired,
    completed: copy.statuses.completed,
    overdue: copy.statuses.overdue,
  }[status];
}

function translateBatchAction(copy: Messages["batches"], action: BatchAction) {
  return {
    none: copy.detail.noAction,
    discounted: copy.actions.discounted,
    removed: copy.actions.removed,
    checkedOk: copy.actions.checkedOk,
  }[action];
}

function activityToneClass(tone: "critical" | "warning" | "info" | "success") {
  const map = {
    critical: "bg-status-critical",
    warning: "bg-status-warning",
    info: "bg-status-info",
    success: "bg-status-success",
  };

  return map[tone];
}

function formatIssueLevel(copy: Messages["stores"], batch: BatchRecord) {
  if (batch.status === "overdue") {
    return copy.detail.issueLevels.critical;
  }

  if (batch.escalated || batch.status === "discussionRequired") {
    return copy.detail.issueLevels.escalated;
  }

  return copy.detail.issueLevels.warning;
}

export function StoreDetailPage({ locale, messages, store }: StoreDetailPageProps) {
  const copy = messages.stores;
  const batchesCopy = messages.batches;

  const storeBatches = batchRecords.filter((batch) => batch.store === store.name);
  const problemBatches = storeBatches.filter(
    (batch) =>
      batch.status === "overdue" ||
      batch.status === "pending" ||
      batch.status === "discussionRequired" ||
      batch.escalated,
  );
  const escalatedCount = problemBatches.filter(
    (batch) => batch.escalated || batch.status === "discussionRequired",
  ).length;
  const overdueCount = problemBatches.filter((batch) => batch.status === "overdue").length;
  const pendingCount = problemBatches.filter((batch) => batch.status === "pending").length;
  const recentActivity = storeActivityById[store.id] ?? [];

  return (
    <AppShell
      activePath={`/${locale}/stores`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <Link
              href={`/${locale}/stores`}
              className="btn-utility"
            >
              ← {copy.detail.back}
            </Link>
            <h2 className="mt-3 text-4xl font-bold">{store.name}</h2>
            <p className="mt-2 text-ink-700">
              {store.code} · {store.address}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className={store.status === "active" ? "status-pill border-emerald-200 bg-emerald-50 text-status-success" : "status-pill border-slate-200 bg-slate-100 text-ink-500"}>
              {store.status === "active" ? copy.statuses.active : copy.statuses.inactive}
            </span>
            {overdueCount > 0 ? (
              <span className="status-pill-critical">
                {overdueCount} {copy.detail.summary.overdue}
              </span>
            ) : null}
            {escalatedCount > 0 ? (
              <span className="status-pill-escalated">
                {escalatedCount} {copy.detail.summary.escalated}
              </span>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <article className="card-surface p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-700">
              {copy.detail.summary.totalBatches}
            </div>
            <div className="mt-3 text-[2rem] font-bold">{storeBatches.length}</div>
          </article>
          <article className="card-surface p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-700">
              {copy.detail.summary.problemBatches}
            </div>
            <div className="mt-3 text-[2rem] font-bold">{problemBatches.length}</div>
          </article>
          <article className="card-surface p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-700">
              {copy.detail.summary.pending}
            </div>
            <div className="mt-3 text-[2rem] font-bold">{pendingCount}</div>
          </article>
          <article className="card-surface p-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-700">
              {copy.detail.summary.manager}
            </div>
            <div className="mt-3 text-lg font-semibold">{store.manager}</div>
            <div className="mt-1 text-sm text-ink-700">{store.phone}</div>
          </article>
        </div>

        <div className="mt-4 grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
          <article className="card-surface p-5">
            <div className="mb-4">
              <h3 className="text-2xl font-semibold">{copy.detail.problemItemsTitle}</h3>
            </div>

            <div className="overflow-hidden rounded-[20px] border border-app-border">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-app-border bg-white">
                  <thead className="bg-app-subtle">
                    <tr className="text-left text-xs font-bold uppercase tracking-[0.06em] text-ink-700">
                      <th className="px-5 py-4">{copy.detail.table.product}</th>
                      <th className="px-5 py-4">{copy.detail.table.batch}</th>
                      <th className="px-5 py-4">{copy.detail.table.expiry}</th>
                      <th className="px-5 py-4">{copy.detail.table.status}</th>
                      <th className="px-5 py-4">{copy.detail.table.issueLevel}</th>
                      <th className="px-5 py-4">{copy.detail.table.action}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-app-border text-sm">
                    {problemBatches.map((batch) => (
                      <tr key={batch.id} className="hover:bg-app-subtle/70">
                        <td className="px-5 py-4">
                          <div className="font-semibold">{batch.product}</div>
                          <div className="mt-1 text-xs text-ink-500">{batch.category}</div>
                        </td>
                        <td className="px-5 py-4 font-medium text-ink-900">{batch.id.toUpperCase()}</td>
                        <td className="px-5 py-4">
                          <div className="font-semibold text-amber-600">{batch.expiry}</div>
                          <div className="mt-1 text-xs text-ink-500">{batch.expiryHint}</div>
                        </td>
                        <td className="px-5 py-4">
                          <span className={`inline-flex rounded-full border px-3 py-1 text-sm font-semibold ${statusPillClass(batch.status)}`}>
                            {translateBatchStatus(batchesCopy, batch.status)}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className={batch.status === "overdue" ? "status-pill-critical" : batch.escalated || batch.status === "discussionRequired" ? "status-pill-escalated" : "status-pill-warning"}>
                            {formatIssueLevel(copy, batch)}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <Link
                            href={`/${locale}/batches/${batch.id}`}
                            className="inline-flex items-center gap-2 rounded-xl border border-app-border bg-white px-3 py-2 text-xs font-semibold text-ink-700 transition hover:border-brand-active/40 hover:text-brand-strong"
                          >
                            {copy.detail.table.viewBatch}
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
                              <path d="m9 18 6-6-6-6" />
                            </svg>
                          </Link>
                        </td>
                      </tr>
                    ))}
                    {problemBatches.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-5 py-10 text-center text-ink-700">
                          {copy.detail.noProblems}
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          <div className="space-y-4">
            <article className="card-surface p-5">
              <h3 className="text-2xl font-semibold">{copy.detail.storeInfoTitle}</h3>
              <div className="mt-4 grid gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.detail.info.address}
                  </div>
                  <div className="mt-2 text-ink-900">{store.address}</div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.detail.info.manager}
                  </div>
                  <div className="mt-2 text-ink-900">{store.manager}</div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.detail.info.phone}
                  </div>
                  <div className="mt-2 text-ink-900">{store.phone}</div>
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.detail.info.latestIssue}
                  </div>
                  <div className="mt-2 text-ink-900">
                    {problemBatches[0]
                      ? `${problemBatches[0].product} · ${translateBatchAction(
                          batchesCopy,
                          problemBatches[0].action,
                        )}`
                      : copy.detail.noProblems}
                  </div>
                </div>
              </div>
            </article>

            <article className="card-surface p-5">
              <h3 className="text-2xl font-semibold">{copy.detail.activityTitle}</h3>
              <div className="mt-4 space-y-4">
                {recentActivity.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <span className={`mt-2 h-2.5 w-2.5 rounded-full ${activityToneClass(item.tone)}`} />
                    <div>
                      <div className="font-semibold text-ink-900">{item.title}</div>
                      <div className="mt-1 text-sm text-ink-700">{item.meta}</div>
                    </div>
                  </div>
                ))}
                {recentActivity.length === 0 ? (
                  <div className="text-sm text-ink-700">{copy.detail.noActivity}</div>
                ) : null}
              </div>
            </article>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
