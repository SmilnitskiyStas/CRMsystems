"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";
import { storeRecords } from "./stores-data";

type MessengerRegistrationPageProps = {
  locale: Locale;
  messages: Messages;
};

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  role: "user",
  storeId: "st-001",
};

export function MessengerRegistrationPage({
  locale,
  messages,
}: MessengerRegistrationPageProps) {
  const copy = messages.messengerRegistration;
  const stores = useMemo(() => storeRecords.filter((store) => store.status === "active"), []);
  const [telegramUser, setTelegramUser] = useState("@new_employee");
  const [chatId, setChatId] = useState("123456789");
  const [form, setForm] = useState(initialForm);
  const [isRegistered, setIsRegistered] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTelegramUser(params.get("user") ?? "@new_employee");
    setChatId(params.get("chat_id") ?? "123456789");
  }, []);

  function updateForm<K extends keyof typeof initialForm>(
    key: K,
    value: (typeof initialForm)[K],
  ) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim()) {
      setError(copy.errors.required);
      return;
    }

    setError("");
    setIsRegistered(true);
  }

  return (
    <AppShell
      activePath={`/${locale}/users`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <article className="card-surface mx-auto max-w-4xl p-5">
          <div className="mb-5">
            <div className="text-xs font-bold uppercase tracking-[0.08em] text-brand-strong">
              {copy.eyebrow}
            </div>
            <h2 className="mt-2 text-3xl font-bold text-ink-900">{copy.title}</h2>
            <p className="mt-2 text-sm text-ink-700">{copy.subtitle}</p>
          </div>

          <div className="mb-5 grid gap-3 md:grid-cols-2">
            <div className="rounded-[18px] bg-app-subtle p-4">
              <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                {copy.telegramUser}
              </div>
              <div className="mt-2 text-lg font-semibold text-ink-900">{telegramUser}</div>
            </div>
            <div className="rounded-[18px] bg-app-subtle p-4">
              <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
                {copy.chatId}
              </div>
              <div className="mt-2 text-lg font-semibold text-ink-900">{chatId}</div>
            </div>
          </div>

          {!isRegistered ? (
            <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-ink-900">{copy.form.firstName}</span>
                <input
                  value={form.firstName}
                  onChange={(event) => updateForm("firstName", event.target.value)}
                  className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                  placeholder={copy.placeholders.firstName}
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-semibold text-ink-900">{copy.form.lastName}</span>
                <input
                  value={form.lastName}
                  onChange={(event) => updateForm("lastName", event.target.value)}
                  className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                  placeholder={copy.placeholders.lastName}
                />
              </label>

              <label className="grid gap-2 md:col-span-2">
                <span className="text-sm font-semibold text-ink-900">{copy.form.email}</span>
                <input
                  value={form.email}
                  onChange={(event) => updateForm("email", event.target.value)}
                  className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                  placeholder={copy.placeholders.email}
                />
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-semibold text-ink-900">{copy.form.store}</span>
                <select
                  value={form.storeId}
                  onChange={(event) => updateForm("storeId", event.target.value)}
                  className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                >
                  {stores.map((store) => (
                    <option key={store.id} value={store.id}>
                      {store.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2">
                <span className="text-sm font-semibold text-ink-900">{copy.form.role}</span>
                <select
                  value={form.role}
                  onChange={(event) => updateForm("role", event.target.value)}
                  className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                >
                  <option value="user">{copy.roles.user}</option>
                  <option value="manager">{copy.roles.manager}</option>
                  <option value="store_manager">{copy.roles.storeManager}</option>
                </select>
              </label>

              {error ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-status-critical md:col-span-2">
                  {error}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-3 md:col-span-2">
                <button type="submit" className="btn-primary">
                  {copy.actions.complete}
                </button>
                <Link href={`/${locale}`} className="btn-utility">
                  {copy.actions.cancel}
                </Link>
              </div>
            </form>
          ) : (
            <div className="rounded-[22px] border border-emerald-200 bg-emerald-50 p-5">
              <div className="text-lg font-semibold text-status-success">{copy.success.title}</div>
              <div className="mt-2 text-sm text-ink-900">{copy.success.subtitle}</div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href={`/${locale}/telegram/add-product`} className="btn-primary">
                  {copy.success.openAddProduct}
                </Link>
                <span className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-brand-strong shadow-soft">
                  {copy.success.commandHint}
                </span>
              </div>
            </div>
          )}
        </article>
      </section>
    </AppShell>
  );
}
