"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type {
  BatchAction,
  BatchDetailRecord,
  BatchStatus,
} from "./batches-data";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";

type BatchDetailPageProps = {
  locale: Locale;
  messages: Messages;
  batchId: string;
  detail: BatchDetailRecord;
};

type UserRole = "admin" | "store_manager" | "manager" | "user";

type EditableBatchFields = {
  status: BatchStatus;
  actionTaken: BatchAction;
  employeeNote: string;
  discussionRequired: boolean;
  adminDecision: string;
};

const currentUser = {
  name: "Sarah Johnson",
  role: "admin" as UserRole,
};

const editableRoles: UserRole[] = ["admin", "store_manager"];

function detailStatusStyles(status: keyof Messages["batches"]["statuses"]) {
  const map = {
    new: "border-blue-200 bg-blue-50 text-status-info",
    pending: "border-amber-200 bg-amber-50 text-amber-700",
    reviewed: "border-violet-200 bg-violet-50 text-status-violet",
    discussionRequired: "border-orange-200 bg-orange-50 text-orange-600",
    completed: "border-emerald-200 bg-emerald-50 text-status-success",
    overdue: "border-rose-200 bg-rose-50 text-status-critical",
  };

  return map[status];
}

function fieldClassName(isEditing: boolean) {
  return isEditing
    ? "h-12 w-full rounded-2xl border border-app-border bg-white px-4 text-sm text-ink-900 outline-none transition focus:border-brand-active"
    : "h-12 w-full rounded-2xl border border-app-border bg-app-subtle px-4 text-sm text-ink-700";
}

export function BatchDetailPage({
  locale,
  messages,
  batchId,
  detail,
}: BatchDetailPageProps) {
  const copy = messages.batches;
  const canEdit = editableRoles.includes(currentUser.role);
  const initialState = useMemo<EditableBatchFields>(
    () => ({
      status: detail.status,
      actionTaken: detail.actionTaken,
      employeeNote: detail.employeeNote,
      discussionRequired: detail.discussionRequired,
      adminDecision: detail.adminDecision,
    }),
    [detail],
  );

  const [draft, setDraft] = useState<EditableBatchFields>(initialState);
  const [savedState, setSavedState] = useState<EditableBatchFields>(initialState);
  const [isEditing, setIsEditing] = useState(false);
  const [showSavedState, setShowSavedState] = useState(false);

  const translatedStatus = {
    new: copy.statuses.new,
    pending: copy.statuses.pending,
    reviewed: copy.statuses.reviewed,
    discussionRequired: copy.statuses.discussionRequired,
    completed: copy.statuses.completed,
    overdue: copy.statuses.overdue,
  }[draft.status];

  const actionOptions: { value: BatchAction; label: string }[] = [
    { value: "none", label: copy.detail.noAction },
    { value: "discounted", label: copy.actions.discounted },
    { value: "removed", label: copy.actions.removed },
    { value: "checkedOk", label: copy.actions.checkedOk },
  ];

  const statusOptions: { value: BatchStatus; label: string }[] = [
    { value: "new", label: copy.statuses.new },
    { value: "pending", label: copy.statuses.pending },
    { value: "reviewed", label: copy.statuses.reviewed },
    { value: "discussionRequired", label: copy.statuses.discussionRequired },
    { value: "completed", label: copy.statuses.completed },
    { value: "overdue", label: copy.statuses.overdue },
  ];

  const currentActionLabel =
    actionOptions.find((option) => option.value === draft.actionTaken)?.label ??
    copy.detail.noAction;

  function handleEditStart() {
    if (!canEdit) {
      return;
    }

    setDraft(savedState);
    setIsEditing(true);
    setShowSavedState(false);
  }

  function handleCancelEdit() {
    setDraft(savedState);
    setIsEditing(false);
  }

  function handleSave() {
    setSavedState(draft);
    setIsEditing(false);
    setShowSavedState(true);
  }

  return (
    <AppShell
      activePath={`/${locale}/batches`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <Link
              href={`/${locale}/batches`}
              className="btn-utility"
            >
              ← {copy.detail.back}
            </Link>
            <h2 className="mt-3 text-4xl font-bold">{detail.product}</h2>
            <p className="mt-2 text-ink-700">{batchId.toUpperCase()} · {detail.store}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full border px-4 py-2 text-sm font-semibold ${detailStatusStyles(
                draft.status,
              )}`}
            >
              {translatedStatus}
            </span>
            {draft.discussionRequired ? (
              <span className="status-pill-escalated">
                {copy.detail.escalatedLabel}
              </span>
            ) : null}
            {canEdit && !isEditing ? (
              <button type="button" className="btn-utility" onClick={handleEditStart}>
                {copy.detail.edit}
              </button>
            ) : null}
            {canEdit && isEditing ? (
              <>
                <button type="button" className="btn-primary" onClick={handleSave}>
                  {copy.detail.saveChanges}
                </button>
                <button type="button" className="btn-utility" onClick={handleCancelEdit}>
                  {copy.detail.cancelEdit}
                </button>
              </>
            ) : null}
          </div>
        </div>

        <div className="mb-4 grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-card border border-app-border bg-white px-5 py-4 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                  {copy.detail.permissionsTitle}
                </div>
                <div className="mt-2 text-sm text-ink-700">
                  {canEdit ? copy.detail.editableNotice : copy.detail.readOnlyNotice}
                </div>
              </div>
              <div className="rounded-2xl bg-app-subtle px-4 py-2 text-sm font-semibold text-ink-900">
                {copy.detail.currentRoleLabel}: {copy.detail.roles[currentUser.role]}
              </div>
            </div>
          </div>

          {showSavedState ? (
            <div className="rounded-card border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm font-semibold text-status-success shadow-soft">
              {copy.detail.savedNotice}
            </div>
          ) : (
            <div className="rounded-card border border-app-border bg-white px-5 py-4 text-sm text-ink-700 shadow-soft">
              {copy.detail.localStateHint}
            </div>
          )}
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-4">
            <article className="card-surface p-6">
              <h3 className="mb-5 text-xl font-semibold">{copy.detail.batchInformation}</h3>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.product}
                    </div>
                    <div className="mt-2 text-xl font-semibold">{detail.product}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.expiryDate}
                    </div>
                    <div className="mt-2 text-xl font-semibold text-amber-600">
                      {detail.expiryDate}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.assignedTo}
                    </div>
                    <div className="mt-2 text-xl font-semibold">{detail.assignedTo}</div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.store}
                    </div>
                    <div className="mt-2 text-xl font-semibold">{detail.store}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.deliveryDate}
                    </div>
                    <div className="mt-2 text-xl font-semibold">{detail.deliveryDate}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.notified}
                    </div>
                    <div className="mt-2 text-xl font-semibold">{detail.notified}</div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.quantity}
                    </div>
                    <div className="mt-2 text-xl font-semibold">{detail.quantity}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.daysUntilExpiry}
                    </div>
                    <div className="mt-2 text-xl font-semibold text-amber-600">
                      {detail.daysUntilExpiry}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {copy.detail.category}
                    </div>
                    <div className="mt-2">
                      <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-ink-900">
                        {detail.category}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <article className="card-surface p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">{copy.detail.actionResolution}</h3>
                {canEdit ? (
                  <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-brand-strong">
                    {copy.detail.editableFieldsHint}
                  </span>
                ) : null}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink-900">
                    {copy.detail.statusField}
                  </label>
                  {isEditing ? (
                    <select
                      value={draft.status}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          status: event.target.value as BatchStatus,
                        }))
                      }
                      className={fieldClassName(true)}
                    >
                      {statusOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className={fieldClassName(false)}>{translatedStatus}</div>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-ink-900">
                    {copy.detail.actionTaken}
                  </label>
                  {isEditing ? (
                    <select
                      value={draft.actionTaken}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          actionTaken: event.target.value as BatchAction,
                        }))
                      }
                      className={fieldClassName(true)}
                    >
                      {actionOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className={fieldClassName(false)}>{currentActionLabel}</div>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label className="mb-2 block text-sm font-semibold text-ink-900">
                  {copy.detail.employeeNote}
                </label>
                {isEditing ? (
                  <textarea
                    value={draft.employeeNote}
                    onChange={(event) =>
                      setDraft((current) => ({
                        ...current,
                        employeeNote: event.target.value,
                      }))
                    }
                    className="min-h-[128px] w-full rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-brand-active"
                    placeholder={copy.detail.employeeNotePlaceholder}
                  />
                ) : (
                  <div className="rounded-2xl bg-app-subtle p-4 text-sm text-ink-900">
                    {draft.employeeNote || copy.detail.noteEmpty}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-ink-900">
                  {copy.detail.discussionRequired}
                </span>
                {isEditing ? (
                  <label className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-app-border bg-white px-4 py-2 text-sm font-medium text-ink-900">
                    <input
                      type="checkbox"
                      checked={draft.discussionRequired}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          discussionRequired: event.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-app-border text-brand-active focus:ring-brand-active"
                    />
                    {copy.detail.toggleDiscussionRequired}
                  </label>
                ) : (
                  <span
                    className={
                      draft.discussionRequired
                        ? "status-pill-escalated"
                        : "inline-flex rounded-full bg-app-subtle px-3 py-1 text-sm font-semibold text-ink-700"
                    }
                  >
                    {draft.discussionRequired ? copy.detail.yes : copy.detail.no}
                  </span>
                )}
              </div>
            </article>

            {detail.escalation ? (
              <article className="rounded-card border border-rose-200 bg-white p-6 shadow-soft">
                <h3 className="mb-4 text-xl font-semibold text-status-critical">
                  {copy.detail.escalation}
                </h3>

                <div className="rounded-2xl bg-rose-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.detail.escalationReason}
                  </div>
                  <div className="mt-2 text-lg text-ink-900">{detail.escalation.reason}</div>
                </div>

                <div className="mt-5">
                  <label className="mb-2 block text-sm font-semibold text-ink-900">
                    {copy.detail.adminDecision}
                  </label>
                  {isEditing ? (
                    <textarea
                      value={draft.adminDecision}
                      onChange={(event) =>
                        setDraft((current) => ({
                          ...current,
                          adminDecision: event.target.value,
                        }))
                      }
                      className="min-h-[120px] w-full rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-brand-active"
                      placeholder={copy.detail.adminDecisionPlaceholder}
                    />
                  ) : (
                    <div className="rounded-2xl bg-app-subtle p-4 text-sm text-ink-900">
                      {draft.adminDecision || copy.detail.adminDecisionEmpty}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={!canEdit}
                    onClick={() => {
                      if (!canEdit) {
                        return;
                      }

                      setDraft((current) => ({
                        ...current,
                        status: "completed",
                        adminDecision:
                          current.adminDecision || copy.detail.defaultApproveDecision,
                        discussionRequired: false,
                      }));
                      setIsEditing(true);
                      setShowSavedState(false);
                    }}
                  >
                    {copy.detail.approveResolve}
                  </button>
                  <button
                    type="button"
                    className="btn-utility"
                    disabled={!canEdit}
                    onClick={() => {
                      if (!canEdit) {
                        return;
                      }

                      setDraft((current) => ({
                        ...current,
                        status: "discussionRequired",
                        discussionRequired: true,
                        adminDecision:
                          current.adminDecision || copy.detail.defaultMoreInfoDecision,
                      }));
                      setIsEditing(true);
                      setShowSavedState(false);
                    }}
                  >
                    {copy.detail.requestMoreInfo}
                  </button>
                </div>
              </article>
            ) : null}
          </div>

          <div className="space-y-4">
            <article className="card-surface p-6">
              <h3 className="mb-4 text-xl font-semibold">{copy.detail.activityTimeline}</h3>
              <div className="space-y-4">
                {detail.timeline.map((item) => (
                  <div key={item.title} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-brand-active" />
                    <div>
                      <div className="font-semibold text-ink-900">{item.title}</div>
                      <div className="mt-1 text-sm text-ink-700">{item.meta}</div>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="card-surface p-6">
              <h3 className="mb-4 text-xl font-semibold">{copy.detail.notificationsSent}</h3>
              <div className="space-y-3">
                {detail.notifications.map((item) => (
                  <div key={item.title} className="rounded-2xl bg-app-subtle p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium text-ink-900">{item.title}</div>
                      <span className="text-xs font-semibold text-ink-500">
                        {copy.detail.delivered}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-ink-700">{item.body}</div>
                    <div className="mt-2 text-sm text-ink-500">{item.meta}</div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
