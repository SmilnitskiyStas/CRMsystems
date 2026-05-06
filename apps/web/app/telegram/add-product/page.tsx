import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Telegram Add Product Redirect",
  description: "Compatibility route that points to the localized Telegram add-product page.",
};

export default function TelegramAddProductCompatibilityPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-app-bg px-5 py-10">
      <section className="w-full max-w-2xl rounded-card border border-app-border bg-white p-8 text-center shadow-card">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-strong">
          CRM_Systems
        </p>
        <h1 className="mt-2 text-3xl font-bold">Localized route required</h1>
        <p className="mt-3 text-ink-700">
          The Telegram add-product page uses language-prefixed URLs. Open the localized
          version below.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/uk/telegram/add-product" className="btn-primary">
            Відкрити /uk/telegram/add-product
          </Link>
          <Link href="/en/telegram/add-product" className="btn-secondary">
            Open /en/telegram/add-product
          </Link>
        </div>
      </section>
    </main>
  );
}
