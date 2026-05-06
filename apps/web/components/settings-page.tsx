"use client";

import { useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";

type SettingsPageProps = {
  locale: Locale;
  messages: Messages;
};

type ToggleRowProps = {
  label: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
};

function ToggleRow({ label, description, checked, onChange }: ToggleRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-[18px] bg-app-subtle p-4">
      <div className="min-w-0">
        <div className="font-semibold text-ink-900">{label}</div>
        <div className="mt-1 text-sm text-ink-700">{description}</div>
      </div>

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative mt-1 inline-flex h-7 w-12 flex-none rounded-full transition ${
          checked ? "bg-brand-active" : "bg-slate-300"
        }`}
        aria-pressed={checked}
      >
        <span
          className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

function RoleBadge({ tone, children }: { tone: "teal" | "blue" | "amber" | "violet"; children: string }) {
  const classes = {
    teal: "bg-teal-100 text-brand-strong",
    blue: "bg-blue-100 text-status-info",
    amber: "bg-amber-100 text-status-warning",
    violet: "bg-violet-100 text-status-violet",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${classes[tone]}`}>
      {children}
    </span>
  );
}

export function SettingsPage({ locale, messages }: SettingsPageProps) {
  const copy = messages.settings;
  const [telegramEnabled, setTelegramEnabled] = useState(true);
  const [managerEscalation, setManagerEscalation] = useState(true);
  const [dailyDigest, setDailyDigest] = useState(true);
  const [autoReminder, setAutoReminder] = useState(true);
  const [thresholdPrimary, setThresholdPrimary] = useState("3");
  const [thresholdCritical, setThresholdCritical] = useState("1");
  const [defaultLocale, setDefaultLocale] = useState("uk");

  return (
    <AppShell
      activePath={`/${locale}/settings`}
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

            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn-utility">
                {copy.actions.reset}
              </button>
              <button type="button" className="btn-primary">
                {copy.actions.save}
              </button>
            </div>
          </div>
        </article>

        <div className="grid gap-3 xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-3">
            <article className="card-surface p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xl font-semibold">{copy.telegram.title}</h4>
                  <p className="mt-1 text-sm text-ink-700">{copy.telegram.subtitle}</p>
                </div>
                <RoleBadge tone="teal">{copy.status.connected}</RoleBadge>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[18px] bg-app-subtle p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.telegram.botName}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-ink-900">@crm_systems_bot</div>
                </div>

                <div className="rounded-[18px] bg-app-subtle p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.telegram.lastSync}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-ink-900">Apr 29, 2026 09:42</div>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <ToggleRow
                  label={copy.telegram.enabled}
                  description={copy.telegram.enabledHint}
                  checked={telegramEnabled}
                  onChange={setTelegramEnabled}
                />
                <ToggleRow
                  label={copy.telegram.digest}
                  description={copy.telegram.digestHint}
                  checked={dailyDigest}
                  onChange={setDailyDigest}
                />
              </div>
            </article>

            <article className="card-surface p-4">
              <div className="mb-4">
                <h4 className="text-xl font-semibold">{copy.notifications.title}</h4>
                <p className="mt-1 text-sm text-ink-700">{copy.notifications.subtitle}</p>
              </div>

              <div className="space-y-3">
                <ToggleRow
                  label={copy.notifications.autoReminder}
                  description={copy.notifications.autoReminderHint}
                  checked={autoReminder}
                  onChange={setAutoReminder}
                />
                <ToggleRow
                  label={copy.notifications.managerEscalation}
                  description={copy.notifications.managerEscalationHint}
                  checked={managerEscalation}
                  onChange={setManagerEscalation}
                />
              </div>
            </article>

            <article className="card-surface p-4">
              <div className="mb-4">
                <h4 className="text-xl font-semibold">{copy.thresholds.title}</h4>
                <p className="mt-1 text-sm text-ink-700">{copy.thresholds.subtitle}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.thresholds.warningDays}</span>
                  <select
                    value={thresholdPrimary}
                    onChange={(event) => setThresholdPrimary(event.target.value)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    <option value="1">1 day</option>
                    <option value="2">2 days</option>
                    <option value="3">3 days</option>
                    <option value="5">5 days</option>
                    <option value="7">7 days</option>
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.thresholds.criticalDays}</span>
                  <select
                    value={thresholdCritical}
                    onChange={(event) => setThresholdCritical(event.target.value)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    <option value="0">Same day</option>
                    <option value="1">1 day</option>
                    <option value="2">2 days</option>
                  </select>
                </label>
              </div>
            </article>
          </div>

          <div className="space-y-3">
            <article className="card-surface p-4">
              <div className="mb-4">
                <h4 className="text-xl font-semibold">{copy.roles.title}</h4>
                <p className="mt-1 text-sm text-ink-700">{copy.roles.subtitle}</p>
              </div>

              <div className="space-y-3">
                <div className="rounded-[18px] bg-app-subtle p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-ink-900">{copy.roles.admin}</div>
                    <RoleBadge tone="teal">{copy.roles.fullAccess}</RoleBadge>
                  </div>
                  <div className="mt-2 text-sm text-ink-700">{copy.roles.adminHint}</div>
                </div>

                <div className="rounded-[18px] bg-app-subtle p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-ink-900">{copy.roles.storeManager}</div>
                    <RoleBadge tone="blue">{copy.roles.storeScope}</RoleBadge>
                  </div>
                  <div className="mt-2 text-sm text-ink-700">{copy.roles.storeManagerHint}</div>
                </div>

                <div className="rounded-[18px] bg-app-subtle p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-ink-900">{copy.roles.manager}</div>
                    <RoleBadge tone="amber">{copy.roles.limitedEdit}</RoleBadge>
                  </div>
                  <div className="mt-2 text-sm text-ink-700">{copy.roles.managerHint}</div>
                </div>

                <div className="rounded-[18px] bg-app-subtle p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="font-semibold text-ink-900">{copy.roles.user}</div>
                    <RoleBadge tone="violet">{copy.roles.operational}</RoleBadge>
                  </div>
                  <div className="mt-2 text-sm text-ink-700">{copy.roles.userHint}</div>
                </div>
              </div>
            </article>

            <article className="card-surface p-4">
              <div className="mb-4">
                <h4 className="text-xl font-semibold">{copy.system.title}</h4>
                <p className="mt-1 text-sm text-ink-700">{copy.system.subtitle}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.system.defaultLanguage}</span>
                  <select
                    value={defaultLocale}
                    onChange={(event) => setDefaultLocale(event.target.value)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    <option value="uk">Ukrainian</option>
                    <option value="en">English</option>
                  </select>
                </label>

                <div className="rounded-[18px] bg-app-subtle p-4">
                  <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                    {copy.system.environment}
                  </div>
                  <div className="mt-2 text-lg font-semibold text-ink-900">Production Preview</div>
                </div>
              </div>

              <div className="mt-4 rounded-[18px] border border-dashed border-app-border bg-white p-4 text-sm text-ink-700">
                {copy.system.placeholder}
              </div>
            </article>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
