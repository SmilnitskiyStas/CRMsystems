import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Products Redirect",
  description: "Compatibility route that points to the localized Products page.",
};

export default function ProductsCompatibilityPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-app-bg px-5 py-10">
      <section className="w-full max-w-2xl rounded-card border border-app-border bg-white p-8 text-center shadow-card">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-strong">
          CRM_Systems
        </p>
        <h1 className="mt-2 text-3xl font-bold">Localized route required</h1>
        <p className="mt-3 text-ink-700">
          The Products page now uses language-prefixed URLs. Open the localized
          version below.
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/uk/products"
            className="rounded-[14px] bg-gradient-to-b from-[#2cc2b5] to-brand-strong px-5 py-3 font-semibold text-white shadow-card"
          >
            Відкрити /uk/products
          </Link>
          <Link
            href="/en/products"
            className="rounded-[14px] border border-app-border px-5 py-3 font-semibold text-ink-700"
          >
            Open /en/products
          </Link>
        </div>
      </section>
    </main>
  );
}
