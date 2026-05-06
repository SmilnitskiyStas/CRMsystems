import Link from "next/link";
import { ReactNode } from "react";
import type { Locale, Messages } from "../lib/i18n";

export type NavigationItem = {
  label: string;
  href: string;
  icon: string;
};

type AppShellProps = {
  activePath: string;
  locale: Locale;
  messages: Messages["appShell"];
  children: ReactNode;
};

export function AppShell({ activePath, locale, messages, children }: AppShellProps) {
  const localePrefix = `/${locale}`;
  const currentSubpath = activePath.startsWith(localePrefix)
    ? activePath.slice(localePrefix.length)
    : "";
  const normalizedSubpath = currentSubpath || "";

  const navigation: NavigationItem[] = [
    { label: messages.navigation.dashboard, href: `/${locale}`, icon: "DB" },
    { label: messages.navigation.productIntake, href: `/${locale}/product-intake`, icon: "PI" },
    { label: messages.navigation.storeLayout, href: `/${locale}/store-layout`, icon: "SL" },
    { label: messages.navigation.products, href: `/${locale}/products`, icon: "PR" },
    { label: messages.navigation.batches, href: `/${locale}/batches`, icon: "BT" },
    { label: messages.navigation.stores, href: `/${locale}/stores`, icon: "ST" },
    { label: messages.navigation.users, href: `/${locale}/users`, icon: "US" },
    { label: messages.navigation.activityLog, href: `/${locale}/activity-log`, icon: "AL" },
    { label: messages.navigation.notifications, href: `/${locale}/notifications`, icon: "NT" },
    { label: messages.navigation.analytics, href: `/${locale}/analytics`, icon: "AN" },
    { label: messages.navigation.settings, href: `/${locale}/settings`, icon: "SE" }
  ];

  return (
    <main className="min-h-screen bg-app-bg text-ink-900">
      <div className="grid min-h-screen lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden flex-col gap-6 bg-brand-sidebar px-3 py-5 text-ink-50 lg:flex">
          <div className="flex items-center gap-3 px-2">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-active/20 text-sm font-semibold text-teal-100">
              CS
            </div>
            <div>
              <div className="text-xl font-bold">CRM_Systems</div>
              <div className="text-sm text-ink-50/70">{messages.brandSubtitle}</div>
            </div>
          </div>

          <nav className="flex flex-col gap-2" aria-label="Primary">
            {navigation.map((item) => {
              const isActive = item.href === activePath;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
                    isActive
                      ? "bg-brand-active text-white shadow-card"
                      : "text-ink-50/90 hover:bg-white/5"
                  }`}
                >
                  <span className="w-5 text-center text-[11px] font-semibold">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="mt-auto rounded-2xl bg-white/5 px-4 py-3 text-left text-ink-50/80 transition hover:bg-white/10"
          >
            {messages.collapse}
          </button>
        </aside>

        <div className="flex min-w-0 flex-col">
          <header className="border-b border-app-border bg-white/90 px-5 py-5 md:px-7">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <h1 className="text-3xl font-bold">CRM_Systems</h1>
                <p className="mt-1 text-sm text-ink-700 md:text-base">
                  {messages.tagline}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-end">
                <label className="flex min-w-0 items-center gap-3 rounded-2xl border border-app-border bg-white px-4 py-3 text-ink-500 sm:min-w-[320px]">
                  <span>{messages.searchLabel}</span>
                  <input
                    type="text"
                    placeholder={messages.searchPlaceholder}
                    className="min-w-0 flex-1 border-none bg-transparent p-0 text-sm shadow-none ring-0 placeholder:text-ink-500 focus:ring-0"
                  />
                </label>

                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative h-11 w-11 rounded-[14px] border border-app-border bg-white text-sm font-semibold"
                >
                  NT
                  <span className="absolute -right-1 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-status-critical px-1 text-[11px] font-bold text-white">
                    3
                  </span>
                </button>

                <div className="flex items-center gap-2 rounded-2xl border border-app-border bg-white px-3 py-2 text-sm">
                  <span className="font-medium text-ink-700">{messages.languageLabel}</span>
                  <Link
                    href={`/uk${normalizedSubpath}`}
                    className={`rounded-lg px-2 py-1 font-semibold ${
                      locale === "uk" ? "bg-teal-50 text-brand-strong" : "text-ink-500"
                    }`}
                  >
                    UK
                  </Link>
                  <Link
                    href={`/en${normalizedSubpath}`}
                    className={`rounded-lg px-2 py-1 font-semibold ${
                      locale === "en" ? "bg-teal-50 text-brand-strong" : "text-ink-500"
                    }`}
                  >
                    EN
                  </Link>
                </div>

                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-teal-100 font-semibold text-brand-strong">
                    SJ
                  </div>
                  <div>
                    <div className="font-semibold">Sarah Johnson</div>
                    <div className="text-sm text-ink-700">{messages.userRole}</div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {children}
        </div>
      </div>
    </main>
  );
}
