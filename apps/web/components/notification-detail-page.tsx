import Link from "next/link";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";
import type {
  NotificationDetailRecord,
  NotificationLogLevel,
  NotificationStatus,
  NotificationType,
} from "./notifications-data";

type NotificationDetailPageProps = {
  locale: Locale;
  messages: Messages;
  detail: NotificationDetailRecord;
};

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
    return "status-pill border-emerald-200 bg-emerald-50 text-status-success";
  }

  if (status === "failed") {
    return "status-pill border-rose-200 bg-rose-50 text-status-critical";
  }

  return "status-pill border-blue-200 bg-blue-50 text-status-info";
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

function translateNotificationStatus(copy: Messages["notifications"], status: NotificationStatus) {
  if (status === "delivered") {
    return copy.statuses.delivered;
  }

  if (status === "failed") {
    return copy.statuses.failed;
  }

  return copy.statuses.sent;
}

function logDotClass(level: NotificationLogLevel) {
  return {
    info: "bg-blue-500",
    success: "bg-emerald-500",
    warning: "bg-amber-500",
    error: "bg-rose-500",
  }[level];
}

export function NotificationDetailPage({
  locale,
  messages,
  detail,
}: NotificationDetailPageProps) {
  const copy = messages.notifications;

  return (
    <AppShell
      activePath={`/${locale}/notifications`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <Link href={`/${locale}/notifications`} className="btn-utility">
              ← {copy.detail.back}
            </Link>
            <h2 className="mt-3 text-4xl font-bold">{detail.product}</h2>
            <p className="mt-2 text-ink-700">
              {detail.id.toUpperCase()} · {detail.store} · {detail.recipient}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className={notificationTypeClass(detail.type)}>
              {translateNotificationType(copy, detail.type)}
            </span>
            <span className={notificationStatusClass(detail.status)}>
              {translateNotificationStatus(copy, detail.status)}
            </span>
          </div>
        </div>

        <div className="mb-4 grid gap-4 xl:grid-cols-4">
          <article className="card-surface p-5">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.detail.sentAt}
            </div>
            <div className="mt-2 text-xl font-semibold text-ink-900">{detail.sentAt}</div>
          </article>
          <article className="card-surface p-5">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.detail.sentBy}
            </div>
            <div className="mt-2 text-xl font-semibold text-ink-900">{detail.sentBy}</div>
          </article>
          <article className="card-surface p-5">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.detail.attempts}
            </div>
            <div className="mt-2 text-xl font-semibold text-ink-900">{detail.attempts}</div>
          </article>
          <article className="card-surface p-5">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.detail.lastAttempt}
            </div>
            <div className="mt-2 text-xl font-semibold text-ink-900">{detail.lastAttemptAt}</div>
          </article>
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4">
            <article className="card-surface p-6">
              <h3 className="mb-4 text-xl font-semibold">{copy.detail.messageTitle}</h3>
              <div className="rounded-2xl border border-app-border bg-app-subtle p-4">
                <pre className="whitespace-pre-wrap text-sm leading-7 text-ink-900">
                  {detail.fullMessage}
                </pre>
              </div>
            </article>

            <article className="card-surface p-6">
              <h3 className="mb-4 text-xl font-semibold">{copy.detail.contextTitle}</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-app-subtle p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.table.recipient}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-ink-900">{detail.recipient}</div>
                  <div className="mt-1 text-sm text-ink-700">{detail.recipientRole}</div>
                </div>

                <div className="rounded-2xl bg-app-subtle p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.detail.channel}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-ink-900">
                    {copy.channels.telegram}
                  </div>
                  <div className="mt-1 text-sm text-ink-700">{copy.detail.externalId}: {detail.externalId}</div>
                </div>
              </div>

              {detail.failureReason ? (
                <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-status-critical">
                    {copy.detail.failureReason}
                  </div>
                  <div className="mt-2 text-sm text-ink-900">{detail.failureReason}</div>
                </div>
              ) : null}
            </article>

            <article className="card-surface p-6">
              <h3 className="mb-4 text-xl font-semibold">{copy.detail.metadataTitle}</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {detail.metadata.map((item) => (
                  <div key={item.label} className="rounded-2xl bg-app-subtle p-4">
                    <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                      {item.label}
                    </div>
                    <div className="mt-2 text-sm font-semibold text-ink-900">{item.value}</div>
                  </div>
                ))}
              </div>
            </article>
          </div>

          <div className="space-y-4">
            <article className="card-surface p-6">
              <h3 className="mb-4 text-xl font-semibold">{copy.detail.relatedTitle}</h3>
              <div className="space-y-3">
                <div className="rounded-2xl bg-app-subtle p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.table.store}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-ink-900">{detail.store}</div>
                  <Link
                    href={`/${locale}/stores/${detail.storeId}`}
                    className="mt-3 inline-flex text-sm font-semibold text-brand-strong transition hover:text-brand-active"
                  >
                    {copy.actions.openStore}
                  </Link>
                </div>

                <div className="rounded-2xl bg-app-subtle p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.detail.relatedBatch}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-ink-900">
                    {detail.batchId.toUpperCase()}
                  </div>
                  <Link
                    href={`/${locale}/batches/${detail.batchId}`}
                    className="mt-3 inline-flex text-sm font-semibold text-brand-strong transition hover:text-brand-active"
                  >
                    {copy.actions.openBatch}
                  </Link>
                </div>
              </div>
            </article>

            <article className="card-surface p-6">
              <h3 className="mb-4 text-xl font-semibold">{copy.detail.logTitle}</h3>
              <div className="space-y-3">
                {detail.deliveryLog.map((item) => (
                  <div key={`${item.timestamp}-${item.message}`} className="rounded-2xl bg-app-subtle p-4">
                    <div className="flex items-center gap-3">
                      <span className={`h-2.5 w-2.5 rounded-full ${logDotClass(item.level)}`} />
                      <span className="text-sm font-semibold text-ink-900">{item.timestamp}</span>
                    </div>
                    <div className="mt-2 text-sm text-ink-700">{item.message}</div>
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
