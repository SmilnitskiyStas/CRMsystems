import type { Metadata } from "next";
import Link from "next/link";
import { getMessages } from "../lib/i18n";

export const metadata: Metadata = {
  title: "CRM_Systems",
  description: "Choose the language for the CRM_Systems interface.",
};

export default function LocaleLandingPage() {
  const uk = getMessages("uk");
  const en = getMessages("en");

  return (
    <main className="flex min-h-screen items-center justify-center bg-app-bg px-5 py-10">
      <section className="w-full max-w-3xl rounded-card border border-app-border bg-white p-8 shadow-card">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-strong">
            CRM_Systems
          </p>
          <h1 className="mt-2 text-4xl font-bold">{uk.localeLanding.title}</h1>
          <p className="mt-3 text-ink-700">{uk.localeLanding.subtitle}</p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Link
            href="/uk"
            className="rounded-card border border-app-border bg-app-subtle p-6 transition hover:border-brand-active hover:shadow-soft"
          >
            <div className="text-sm font-semibold text-brand-strong">UK</div>
            <div className="mt-2 text-2xl font-bold">{uk.localeSwitcher.uk}</div>
            <div className="mt-2 text-ink-700">{uk.localeLanding.uk}</div>
          </Link>

          <Link
            href="/en"
            className="rounded-card border border-app-border bg-app-subtle p-6 transition hover:border-brand-active hover:shadow-soft"
          >
            <div className="text-sm font-semibold text-brand-strong">EN</div>
            <div className="mt-2 text-2xl font-bold">{en.localeSwitcher.en}</div>
            <div className="mt-2 text-ink-700">{en.localeLanding.en}</div>
          </Link>
        </div>
      </section>
    </main>
  );
}
