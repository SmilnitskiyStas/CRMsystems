"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";
import { storeRecords, type StoreRecord, type StoreStatus } from "./stores-data";

const emptyForm = {
  code: "",
  name: "",
  address: "",
  manager: "",
  phone: "",
  status: "active" as StoreStatus,
};

function storeStatusClass(status: StoreStatus) {
  return status === "active"
    ? "inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-status-success"
    : "inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-ink-500";
}

function LocationIcon() {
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
      <path d="M12 21s-6-4.35-6-10a6 6 0 1 1 12 0c0 5.65-6 10-6 10Z" />
      <circle cx="12" cy="11" r="2.5" />
    </svg>
  );
}

function UserIcon() {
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
      <path d="M20 21a8 8 0 0 0-16 0" />
      <circle cx="12" cy="8" r="4" />
    </svg>
  );
}

function PhoneIcon() {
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
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.78 19.78 0 0 1-8.63-3.07 19.4 19.4 0 0 1-6-6A19.78 19.78 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.62a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6.27 6.27l1.28-1.29a2 2 0 0 1 2.11-.45c.84.3 1.72.51 2.62.63A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function BatchIcon() {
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
      <path d="m12 3 8 4.5-8 4.5-8-4.5L12 3Z" />
      <path d="M4 12l8 4.5 8-4.5" />
      <path d="M4 16.5 12 21l8-4.5" />
    </svg>
  );
}

type StoresPageProps = {
  locale: Locale;
  messages: Messages;
};

export function StoresPage({ locale, messages }: StoresPageProps) {
  const copy = messages.stores;
  const [stores, setStores] = useState<StoreRecord[]>(storeRecords);
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const filteredStores = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return stores.filter((store) => {
      if (!normalizedSearch) {
        return true;
      }

      return (
        store.name.toLowerCase().includes(normalizedSearch) ||
        store.code.toLowerCase().includes(normalizedSearch) ||
        store.address.toLowerCase().includes(normalizedSearch) ||
        store.manager.toLowerCase().includes(normalizedSearch)
      );
    });
  }, [search, stores]);

  function closeModal() {
    setIsModalOpen(false);
    setForm(emptyForm);
    setError("");
  }

  function updateForm<K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleCreateStore(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.code || !form.name || !form.address || !form.manager || !form.phone) {
      setError(copy.errors.required);
      return;
    }

    const duplicateCode = stores.some(
      (store) => store.code.toLowerCase() === form.code.trim().toLowerCase(),
    );

    if (duplicateCode) {
      setError(copy.errors.duplicateCode);
      return;
    }

    const nextStore: StoreRecord = {
      id: form.code.trim().toLowerCase(),
      code: form.code.trim().toUpperCase(),
      name: form.name.trim(),
      address: form.address.trim(),
      manager: form.manager.trim(),
      phone: form.phone.trim(),
      status: form.status,
      batches: 0,
      overdue: 0,
      escalated: 0,
    };

    setStores((current) => [nextStore, ...current]);
    closeModal();
  }

  return (
    <AppShell
      activePath={`/${locale}/stores`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <article className="mb-5">
          <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <p className="text-sm text-ink-700">
                {filteredStores.length} {copy.records}
              </p>
              <label className="flex h-[52px] w-full min-w-0 max-w-[386px] items-center gap-3 rounded-2xl border border-app-border bg-white px-4 py-3 text-ink-500 shadow-soft sm:w-[386px]">
                <span>{messages.appShell.searchLabel}</span>
                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder={copy.searchPlaceholder}
                  className="min-w-0 flex-1 border-none bg-transparent p-0 text-sm shadow-none ring-0 placeholder:text-ink-500 focus:ring-0"
                />
              </label>
            </div>
            <button
              type="button"
              className="btn-primary self-start"
              onClick={() => {
                setForm(emptyForm);
                setError("");
                setIsModalOpen(true);
              }}
            >
              <span className="text-base leading-none">+</span>
              {copy.actions.add}
            </button>
          </div>
        </article>

        <div className="grid gap-4 xl:grid-cols-3">
          {filteredStores.map((store) => (
            <article key={store.id} className="card-surface p-5">
              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/${locale}/stores/${store.id}`}
                      className="text-[1.9rem] font-semibold leading-tight tracking-[-0.02em] transition hover:text-brand-strong"
                    >
                      {store.name}
                    </Link>
                    <span className={storeStatusClass(store.status)}>
                      {store.status === "active" ? copy.statuses.active : copy.statuses.inactive}
                    </span>
                  </div>
                  <div className="mt-1 text-sm text-ink-500">{store.code}</div>
                </div>
              </div>

              <div className="mt-5 space-y-3 text-sm text-ink-700">
                <div className="flex items-center gap-3">
                  <span className="text-ink-500">
                    <LocationIcon />
                  </span>
                  <span>{store.address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-ink-500">
                    <UserIcon />
                  </span>
                  <span>{store.manager}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-ink-500">
                    <PhoneIcon />
                  </span>
                  <span>{store.phone}</span>
                </div>
              </div>

              <div className="mt-5 border-t border-app-border pt-4">
                <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
                  <div className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 text-status-info">
                    <BatchIcon />
                    <span className="text-ink-700">
                      {store.batches} {copy.batchLabel}
                    </span>
                  </span>

                  {store.overdue > 0 ? (
                    <span className="inline-flex items-center gap-2 text-status-critical">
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
                        <path d="M12 3 2 20h20L12 3Z" />
                        <path d="M12 9v4" />
                        <path d="M12 17h.01" />
                      </svg>
                      <span>
                        {store.overdue} {copy.overdueLabel}
                      </span>
                    </span>
                  ) : null}

                  {store.escalated > 0 ? (
                    <span className="inline-flex rounded-lg bg-red-500 px-2.5 py-1 text-xs font-semibold text-white">
                      {store.escalated} {copy.escalatedLabel}
                    </span>
                  ) : null}
                  </div>

                  <Link
                    href={`/${locale}/stores/${store.id}`}
                    className="inline-flex items-center gap-2 rounded-xl border border-app-border bg-white px-3 py-2 text-xs font-semibold text-ink-700 transition hover:border-brand-active/40 hover:text-brand-strong"
                  >
                    {copy.actions.viewDetails}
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
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredStores.length === 0 ? (
          <div className="mt-6 rounded-card border border-app-border bg-white px-6 py-10 text-center text-ink-700 shadow-soft">
            {copy.empty}
          </div>
        ) : null}

        {isModalOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/45 px-4 py-8">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card bg-white p-6 shadow-card">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-strong">
                    {copy.modal.eyebrow}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold">{copy.modal.title}</h3>
                  <p className="mt-2 text-sm text-ink-700">{copy.modal.subtitle}</p>
                </div>

                <button type="button" onClick={closeModal} className="btn-utility">
                  {copy.actions.close}
                </button>
              </div>

              <form className="grid gap-4 md:grid-cols-2" onSubmit={handleCreateStore}>
                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.code}</span>
                  <input
                    value={form.code}
                    onChange={(event) => updateForm("code", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.code}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.name}</span>
                  <input
                    value={form.name}
                    onChange={(event) => updateForm("name", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.name}
                  />
                </label>

                <label className="grid gap-2 md:col-span-2">
                  <span className="text-sm font-semibold">{copy.form.address}</span>
                  <input
                    value={form.address}
                    onChange={(event) => updateForm("address", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.address}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.manager}</span>
                  <input
                    value={form.manager}
                    onChange={(event) => updateForm("manager", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.manager}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.phone}</span>
                  <input
                    value={form.phone}
                    onChange={(event) => updateForm("phone", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.phone}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.status}</span>
                  <select
                    value={form.status}
                    onChange={(event) => updateForm("status", event.target.value as StoreStatus)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    <option value="active">{copy.statuses.active}</option>
                    <option value="inactive">{copy.statuses.inactive}</option>
                  </select>
                </label>

                {error ? (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-status-critical md:col-span-2">
                    {error}
                  </div>
                ) : null}

                <div className="flex justify-end gap-3 md:col-span-2">
                  <button type="button" onClick={closeModal} className="btn-utility">
                    {copy.actions.cancel}
                  </button>
                  <button type="submit" className="btn-primary">
                    {copy.actions.save}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : null}
      </section>
    </AppShell>
  );
}
