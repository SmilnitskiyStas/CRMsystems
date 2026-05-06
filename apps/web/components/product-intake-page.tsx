"use client";

import { useEffect, useMemo, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";
import { storeRecords } from "./stores-data";

type IntakeProduct = {
  article: string;
  barcode: string;
  name: string;
  category: string;
  unit: string;
};

type BatchStatus = "open" | "closed";

type BatchSession = {
  id: string;
  batchNumber: string;
  storeId: string;
  storeName: string;
  deliveryDate: string;
  status: BatchStatus;
  createdBy: string;
  openedAt: string;
  closedAt: string | null;
  notes: string;
  lastUpdated: string;
};

type BatchItem = {
  id: string;
  batchId: string;
  productName: string;
  article: string;
  barcode: string;
  quantity: string;
  expiryDate: string;
  addedBy: string;
  addedAt: string;
  lastEditedBy: string;
};

type IntakeActivity = {
  id: string;
  batchId: string;
  title: string;
  meta: string;
};

const currentUser = {
  name: "Sarah Johnson",
  role: "Admin",
};

const productCatalog: IntakeProduct[] = [
  {
    article: "ART-10001",
    barcode: "4901234567890",
    name: "Organic Whole Milk 1L",
    category: "Dairy",
    unit: "PCS",
  },
  {
    article: "ART-10002",
    barcode: "4901234567891",
    name: "Sourdough Bread Loaf",
    category: "Bakery",
    unit: "PCS",
  },
  {
    article: "ART-10003",
    barcode: "4901234567892",
    name: "Fresh Chicken Breast 500g",
    category: "Meat",
    unit: "KG",
  },
  {
    article: "ART-10004",
    barcode: "4901234567893",
    name: "Greek Yogurt 200g",
    category: "Dairy",
    unit: "PCS",
  },
  {
    article: "ART-10007",
    barcode: "4901234567896",
    name: "Mixed Salad Pack 250g",
    category: "Produce",
    unit: "PACKS",
  },
];

const initialBatches: BatchSession[] = [
  {
    id: "intake-batch-001",
    batchNumber: "DM-2026-04-30-A",
    storeId: "st-001",
    storeName: "Downtown Metro",
    deliveryDate: "2026-04-30",
    status: "open",
    createdBy: "Sarah Johnson",
    openedAt: "Apr 30, 09:10 AM",
    closedAt: null,
    notes: "Morning refrigerated delivery",
    lastUpdated: "Apr 30, 09:34 AM",
  },
  {
    id: "intake-batch-002",
    batchNumber: "DM-2026-04-30-B",
    storeId: "st-001",
    storeName: "Downtown Metro",
    deliveryDate: "2026-04-30",
    status: "closed",
    createdBy: "Tom Baker",
    openedAt: "Apr 30, 11:05 AM",
    closedAt: "Apr 30, 11:42 AM",
    notes: "Secondary bakery shipment",
    lastUpdated: "Apr 30, 11:42 AM",
  },
  {
    id: "intake-batch-003",
    batchNumber: "HP-2026-04-29-A",
    storeId: "st-003",
    storeName: "Harbor Point",
    deliveryDate: "2026-04-29",
    status: "open",
    createdBy: "Emily Davis",
    openedAt: "Apr 29, 03:14 PM",
    closedAt: null,
    notes: "Yogurt and dairy intake",
    lastUpdated: "Apr 29, 03:48 PM",
  },
];

const initialItems: BatchItem[] = [
  {
    id: "item-001",
    batchId: "intake-batch-001",
    productName: "Organic Whole Milk 1L",
    article: "ART-10001",
    barcode: "4901234567890",
    quantity: "24 pcs",
    expiryDate: "2026-05-04",
    addedBy: "Sarah Johnson",
    addedAt: "Apr 30, 09:18 AM",
    lastEditedBy: "Sarah Johnson",
  },
  {
    id: "item-002",
    batchId: "intake-batch-001",
    productName: "Greek Yogurt 200g",
    article: "ART-10004",
    barcode: "4901234567893",
    quantity: "18 pcs",
    expiryDate: "2026-05-03",
    addedBy: "Sarah Johnson",
    addedAt: "Apr 30, 09:24 AM",
    lastEditedBy: "Sarah Johnson",
  },
  {
    id: "item-003",
    batchId: "intake-batch-002",
    productName: "Sourdough Bread Loaf",
    article: "ART-10002",
    barcode: "4901234567891",
    quantity: "12 pcs",
    expiryDate: "2026-05-01",
    addedBy: "Tom Baker",
    addedAt: "Apr 30, 11:16 AM",
    lastEditedBy: "Tom Baker",
  },
];

const initialActivity: IntakeActivity[] = [
  {
    id: "act-001",
    batchId: "intake-batch-001",
    title: "Batch opened by Sarah Johnson",
    meta: "Apr 30, 09:10 AM · Downtown Metro",
  },
  {
    id: "act-002",
    batchId: "intake-batch-001",
    title: "Organic Whole Milk 1L added to the batch",
    meta: "Apr 30, 09:18 AM · 24 pcs",
  },
  {
    id: "act-003",
    batchId: "intake-batch-002",
    title: "Secondary bakery batch closed after intake",
    meta: "Apr 30, 11:42 AM · Downtown Metro",
  },
];

const emptyProductForm = {
  barcode: "",
  article: "",
  name: "",
  category: "",
  unit: "PCS",
  quantity: "",
  expiryDate: "",
};

const emptyBatchForm = {
  batchNumber: "",
  deliveryDate: "2026-04-30",
  notes: "",
};

function statusBadge(status: BatchStatus, copy: Messages["productIntake"]) {
  return status === "open"
    ? "inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-status-success"
    : "inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-ink-700";
}

type ProductIntakePageProps = {
  locale: Locale;
  messages: Messages;
  entrySource?: "telegram" | "messenger";
};

export function ProductIntakePage({
  locale,
  messages,
  entrySource,
}: ProductIntakePageProps) {
  const copy = messages.productIntake;
  const activeStores = storeRecords.filter((store) => store.status === "active");
  const [batches, setBatches] = useState<BatchSession[]>(initialBatches);
  const [items, setItems] = useState<BatchItem[]>(initialItems);
  const [activity, setActivity] = useState<IntakeActivity[]>(initialActivity);
  const [selectedStoreId, setSelectedStoreId] = useState(activeStores[0]?.id ?? "");
  const [selectedDate, setSelectedDate] = useState("2026-04-30");
  const [selectedBatchId, setSelectedBatchId] = useState("intake-batch-001");
  const [productForm, setProductForm] = useState(emptyProductForm);
  const [batchForm, setBatchForm] = useState(emptyBatchForm);
  const [lookupState, setLookupState] = useState<"idle" | "found" | "not_found">("idle");
  const [error, setError] = useState("");
  const [batchError, setBatchError] = useState("");

  const filteredBatches = useMemo(() => {
    return batches.filter(
      (batch) => batch.storeId === selectedStoreId && batch.deliveryDate === selectedDate,
    );
  }, [batches, selectedDate, selectedStoreId]);

  useEffect(() => {
    if (!filteredBatches.find((batch) => batch.id === selectedBatchId)) {
      setSelectedBatchId(filteredBatches[0]?.id ?? "");
    }
  }, [filteredBatches, selectedBatchId]);

  const selectedBatch = useMemo(
    () => batches.find((batch) => batch.id === selectedBatchId) ?? null,
    [batches, selectedBatchId],
  );

  const currentBatchItems = useMemo(
    () => items.filter((item) => item.batchId === selectedBatchId),
    [items, selectedBatchId],
  );

  const currentBatchActivity = useMemo(
    () => activity.filter((entry) => entry.batchId === selectedBatchId).slice(0, 6),
    [activity, selectedBatchId],
  );

  const summary = {
    openBatches: filteredBatches.filter((batch) => batch.status === "open").length,
    totalItems: currentBatchItems.length,
    storeName: activeStores.find((store) => store.id === selectedStoreId)?.name ?? "—",
  };

  function updateProductForm<K extends keyof typeof emptyProductForm>(
    key: K,
    value: (typeof emptyProductForm)[K],
  ) {
    setProductForm((current) => ({ ...current, [key]: value }));
  }

  function updateBatchForm<K extends keyof typeof emptyBatchForm>(
    key: K,
    value: (typeof emptyBatchForm)[K],
  ) {
    setBatchForm((current) => ({ ...current, [key]: value }));
  }

  function handleBarcodeLookup() {
    const barcode = productForm.barcode.trim();
    if (!barcode) {
      setLookupState("idle");
      return;
    }

    const found = productCatalog.find((product) => product.barcode === barcode);

    if (found) {
      setProductForm((current) => ({
        ...current,
        article: found.article,
        name: found.name,
        category: found.category,
        unit: found.unit,
      }));
      setLookupState("found");
      setError("");
      return;
    }

    setLookupState("not_found");
  }

  function handleCreateBatch() {
    const store = activeStores.find((item) => item.id === selectedStoreId);

    if (!store || !batchForm.batchNumber.trim() || !batchForm.deliveryDate.trim()) {
      setBatchError(copy.errors.batchRequired);
      return;
    }

    const duplicate = batches.some(
      (batch) =>
        batch.batchNumber.toLowerCase() === batchForm.batchNumber.trim().toLowerCase() &&
        batch.storeId === selectedStoreId,
    );

    if (duplicate) {
      setBatchError(copy.errors.batchDuplicate);
      return;
    }

    const nextBatch: BatchSession = {
      id: `intake-batch-${Date.now()}`,
      batchNumber: batchForm.batchNumber.trim(),
      storeId: store.id,
      storeName: store.name,
      deliveryDate: batchForm.deliveryDate,
      status: "open",
      createdBy: currentUser.name,
      openedAt: "Apr 30, 01:04 PM",
      closedAt: null,
      notes: batchForm.notes.trim(),
      lastUpdated: "Apr 30, 01:04 PM",
    };

    setBatches((current) => [nextBatch, ...current]);
    setActivity((current) => [
      {
        id: `act-${Date.now()}`,
        batchId: nextBatch.id,
        title: `${nextBatch.batchNumber} created and opened by ${currentUser.name}`,
        meta: `${nextBatch.openedAt} · ${nextBatch.storeName}`,
      },
      ...current,
    ]);
    setSelectedBatchId(nextBatch.id);
    setBatchError("");
    setBatchForm((current) => ({ ...current, batchNumber: "", notes: "" }));
  }

  function handleToggleBatchStatus(nextStatus: BatchStatus) {
    if (!selectedBatch) {
      return;
    }

    setBatches((current) =>
      current.map((batch) =>
        batch.id === selectedBatch.id
          ? {
              ...batch,
              status: nextStatus,
              closedAt: nextStatus === "closed" ? "Apr 30, 01:22 PM" : null,
              lastUpdated: "Apr 30, 01:22 PM",
            }
          : batch,
      ),
    );

    setActivity((current) => [
      {
        id: `act-${Date.now()}`,
        batchId: selectedBatch.id,
        title:
          nextStatus === "closed"
            ? `${selectedBatch.batchNumber} closed by ${currentUser.name}`
            : `${selectedBatch.batchNumber} reopened by ${currentUser.name}`,
        meta: `Apr 30, 01:22 PM · ${selectedBatch.storeName}`,
      },
      ...current,
    ]);
  }

  function handleAddProduct() {
    if (!selectedBatch) {
      setError(copy.errors.batchSelect);
      return;
    }

    if (selectedBatch.status === "closed") {
      setError(copy.errors.batchClosed);
      return;
    }

    if (
      !productForm.barcode.trim() ||
      !productForm.article.trim() ||
      !productForm.name.trim() ||
      !productForm.category.trim() ||
      !productForm.quantity.trim() ||
      !productForm.expiryDate.trim()
    ) {
      setError(copy.errors.productRequired);
      return;
    }

    const nextItem: BatchItem = {
      id: `item-${Date.now()}`,
      batchId: selectedBatch.id,
      productName: productForm.name.trim(),
      article: productForm.article.trim(),
      barcode: productForm.barcode.trim(),
      quantity: productForm.quantity.trim(),
      expiryDate: productForm.expiryDate,
      addedBy: currentUser.name,
      addedAt: "Apr 30, 01:11 PM",
      lastEditedBy: currentUser.name,
    };

    setItems((current) => [nextItem, ...current]);
    setBatches((current) =>
      current.map((batch) =>
        batch.id === selectedBatch.id ? { ...batch, lastUpdated: "Apr 30, 01:11 PM" } : batch,
      ),
    );
    setActivity((current) => [
      {
        id: `act-${Date.now() + 1}`,
        batchId: selectedBatch.id,
        title: `${nextItem.productName} added to ${selectedBatch.batchNumber}`,
        meta: `${nextItem.addedAt} · ${nextItem.quantity}`,
      },
      ...current,
    ]);
    setProductForm(emptyProductForm);
    setLookupState("idle");
    setError("");
  }

  return (
    <AppShell
      activePath={`/${locale}/product-intake`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        {entrySource ? (
          <article className="card-surface mb-3 border-brand-active/30 bg-teal-50/40 p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.06em] text-brand-strong">
                  {entrySource === "telegram" ? copy.entry.telegramBadge : copy.entry.messengerBadge}
                </div>
                <div className="mt-1 text-lg font-semibold text-ink-900">
                  {copy.entry.title}
                </div>
                <div className="mt-1 text-sm text-ink-700">{copy.entry.subtitle}</div>
              </div>
              <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-strong shadow-soft">
                {copy.entry.command}
              </span>
            </div>
          </article>
        ) : null}

        <div className="mb-3 grid gap-3 sm:grid-cols-3">
          <article className="card-surface p-4">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.summary.store}
            </div>
            <div className="mt-2 text-xl font-semibold text-ink-900">{summary.storeName}</div>
          </article>
          <article className="card-surface p-4">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.summary.openBatches}
            </div>
            <div className="mt-2 text-xl font-semibold text-status-success">
              {summary.openBatches}
            </div>
          </article>
          <article className="card-surface p-4">
            <div className="text-xs font-bold uppercase tracking-[0.06em] text-ink-500">
              {copy.summary.batchItems}
            </div>
            <div className="mt-2 text-xl font-semibold text-brand-strong">
              {summary.totalItems}
            </div>
          </article>
        </div>

        <div className="grid gap-3 2xl:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-3">
            <article className="card-surface p-4">
              <div className="mb-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-2xl font-semibold">{copy.title}</h3>
                  <p className="mt-1 text-sm text-ink-700">{copy.subtitle}</p>
                </div>
                <div className="rounded-2xl bg-app-subtle px-4 py-2 text-sm font-semibold text-ink-900">
                  {copy.userAccountability.currentUser}: {currentUser.name}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.filters.store}</span>
                  <select
                    value={selectedStoreId}
                    onChange={(event) => setSelectedStoreId(event.target.value)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    {activeStores.map((store) => (
                      <option key={store.id} value={store.id}>
                        {store.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.filters.date}</span>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(event) => setSelectedDate(event.target.value)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  />
                </label>
              </div>
            </article>

            <article className="card-surface p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xl font-semibold">{copy.productForm.title}</h4>
                  <p className="mt-1 text-sm text-ink-700">{copy.productForm.subtitle}</p>
                </div>
                <button type="button" className="btn-secondary" onClick={handleBarcodeLookup}>
                  {copy.actions.scan}
                </button>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.barcode}</span>
                  <input
                    value={productForm.barcode}
                    onChange={(event) => updateProductForm("barcode", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.placeholders.barcode}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.article}</span>
                  <input
                    value={productForm.article}
                    onChange={(event) => updateProductForm("article", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.placeholders.article}
                  />
                </label>

                <label className="grid gap-2 md:col-span-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.productName}</span>
                  <input
                    value={productForm.name}
                    onChange={(event) => updateProductForm("name", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.placeholders.productName}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.category}</span>
                  <input
                    value={productForm.category}
                    onChange={(event) => updateProductForm("category", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.placeholders.category}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.unit}</span>
                  <select
                    value={productForm.unit}
                    onChange={(event) => updateProductForm("unit", event.target.value)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    {["PCS", "KG", "PACKS", "BOX", "L"].map((unit) => (
                      <option key={unit} value={unit}>
                        {unit}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.quantity}</span>
                  <input
                    value={productForm.quantity}
                    onChange={(event) => updateProductForm("quantity", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.placeholders.quantity}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.expiryDate}</span>
                  <input
                    type="date"
                    value={productForm.expiryDate}
                    onChange={(event) => updateProductForm("expiryDate", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                  />
                </label>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {lookupState === "found" ? (
                  <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-status-success">
                    {copy.lookup.found}
                  </span>
                ) : null}
                {lookupState === "not_found" ? (
                  <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-status-warning">
                    {copy.lookup.notFound}
                  </span>
                ) : null}
                <span className="text-sm text-ink-700">{copy.lookup.hint}</span>
              </div>

              {error ? (
                <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-status-critical">
                  {error}
                </div>
              ) : null}

              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" className="btn-primary" onClick={handleAddProduct}>
                  {copy.actions.addToBatch}
                </button>
                <button
                  type="button"
                  className="btn-utility"
                  onClick={() => {
                    setProductForm(emptyProductForm);
                    setLookupState("idle");
                    setError("");
                  }}
                >
                  {copy.actions.clear}
                </button>
              </div>
            </article>

            <article className="card-surface p-4">
              <div className="mb-4">
                <h4 className="text-xl font-semibold">{copy.currentBatch.title}</h4>
              </div>

              <div className="overflow-hidden rounded-[20px] border border-app-border">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-app-border bg-white">
                    <thead className="bg-app-subtle">
                      <tr className="text-left text-xs font-bold uppercase tracking-[0.06em] text-ink-700">
                        <th className="px-4 py-3">{copy.table.product}</th>
                        <th className="px-4 py-3">{copy.table.barcode}</th>
                        <th className="px-4 py-3">{copy.table.quantity}</th>
                        <th className="px-4 py-3">{copy.table.expiryDate}</th>
                        <th className="px-4 py-3">{copy.table.addedBy}</th>
                        <th className="px-4 py-3">{copy.table.lastEditedBy}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-app-border text-sm">
                      {currentBatchItems.map((item) => (
                        <tr key={item.id} className="hover:bg-app-subtle/70">
                          <td className="px-4 py-3">
                            <div className="font-semibold text-ink-900">{item.productName}</div>
                            <div className="mt-1 text-xs text-ink-500">{item.article}</div>
                          </td>
                          <td className="px-4 py-3 text-ink-700">{item.barcode}</td>
                          <td className="px-4 py-3 text-ink-900">{item.quantity}</td>
                          <td className="px-4 py-3 text-ink-700">{item.expiryDate}</td>
                          <td className="px-4 py-3 text-ink-700">{item.addedBy}</td>
                          <td className="px-4 py-3 text-ink-700">{item.lastEditedBy}</td>
                        </tr>
                      ))}
                      {currentBatchItems.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="px-4 py-8 text-center text-ink-700">
                            {copy.currentBatch.empty}
                          </td>
                        </tr>
                      ) : null}
                    </tbody>
                  </table>
                </div>
              </div>
            </article>
          </div>

          <div className="space-y-3">
            <article className="card-surface p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h4 className="text-xl font-semibold">{copy.batchManagement.title}</h4>
                  <p className="mt-1 text-sm text-ink-700">{copy.batchManagement.subtitle}</p>
                </div>
                {selectedBatch ? (
                  <span className={statusBadge(selectedBatch.status, copy)}>
                    {selectedBatch.status === "open"
                      ? copy.batchManagement.open
                      : copy.batchManagement.closed}
                  </span>
                ) : null}
              </div>

              <div className="grid gap-3">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.selectBatch}</span>
                  <select
                    value={selectedBatchId}
                    onChange={(event) => setSelectedBatchId(event.target.value)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    {filteredBatches.map((batch) => (
                      <option key={batch.id} value={batch.id}>
                        {batch.batchNumber}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid gap-3 md:grid-cols-2">
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-ink-900">{copy.form.batchNumber}</span>
                    <input
                      value={batchForm.batchNumber}
                      onChange={(event) => updateBatchForm("batchNumber", event.target.value)}
                      className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                      placeholder={copy.placeholders.batchNumber}
                    />
                  </label>

                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-ink-900">{copy.form.deliveryDate}</span>
                    <input
                      type="date"
                      value={batchForm.deliveryDate}
                      onChange={(event) => updateBatchForm("deliveryDate", event.target.value)}
                      className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    />
                  </label>
                </div>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-ink-900">{copy.form.notes}</span>
                  <textarea
                    value={batchForm.notes}
                    onChange={(event) => updateBatchForm("notes", event.target.value)}
                    className="min-h-[88px] rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.placeholders.notes}
                  />
                </label>

                {batchError ? (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-status-critical">
                    {batchError}
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-3">
                  <button type="button" className="btn-primary" onClick={handleCreateBatch}>
                    {copy.actions.createBatch}
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => handleToggleBatchStatus("open")}
                    disabled={!selectedBatch || selectedBatch.status === "open"}
                  >
                    {copy.actions.openBatch}
                  </button>
                  <button
                    type="button"
                    className="btn-utility"
                    onClick={() => handleToggleBatchStatus("closed")}
                    disabled={!selectedBatch || selectedBatch.status === "closed"}
                  >
                    {copy.actions.closeBatch}
                  </button>
                </div>
              </div>
            </article>

            <article className="card-surface p-4">
              <div className="mb-4">
                <h4 className="text-xl font-semibold">{copy.batchHistory.title}</h4>
              </div>

              <div className="space-y-3">
                {filteredBatches.map((batch) => (
                  <button
                    key={batch.id}
                    type="button"
                    onClick={() => setSelectedBatchId(batch.id)}
                    className={`grid w-full gap-2 rounded-[18px] border p-4 text-left transition ${
                      batch.id === selectedBatchId
                        ? "border-brand-active bg-teal-50/40"
                        : "border-app-border bg-app-subtle hover:border-brand-active/35"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-semibold text-ink-900">{batch.batchNumber}</div>
                      <span className={statusBadge(batch.status, copy)}>
                        {batch.status === "open"
                          ? copy.batchManagement.open
                          : copy.batchManagement.closed}
                      </span>
                    </div>
                    <div className="text-sm text-ink-700">
                      {batch.storeName} · {batch.deliveryDate}
                    </div>
                    <div className="grid gap-2 text-xs text-ink-500 sm:grid-cols-3">
                      <div>{copy.batchHistory.createdBy}: {batch.createdBy}</div>
                      <div>{copy.batchHistory.openedAt}: {batch.openedAt}</div>
                      <div>{copy.batchHistory.closedAt}: {batch.closedAt ?? "—"}</div>
                    </div>
                  </button>
                ))}

                {filteredBatches.length === 0 ? (
                  <div className="rounded-[18px] border border-app-border bg-app-subtle p-4 text-sm text-ink-700">
                    {copy.batchHistory.empty}
                  </div>
                ) : null}
              </div>
            </article>

            <article className="card-surface p-4">
              <div className="mb-4">
                <h4 className="text-xl font-semibold">{copy.activity.title}</h4>
              </div>

              <div className="space-y-3">
                {currentBatchActivity.map((entry) => (
                  <div key={entry.id} className="rounded-[18px] bg-app-subtle p-4">
                    <div className="font-semibold text-ink-900">{entry.title}</div>
                    <div className="mt-1 text-sm text-ink-700">{entry.meta}</div>
                  </div>
                ))}

                {currentBatchActivity.length === 0 ? (
                  <div className="rounded-[18px] border border-app-border bg-app-subtle p-4 text-sm text-ink-700">
                    {copy.activity.empty}
                  </div>
                ) : null}
              </div>
            </article>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
