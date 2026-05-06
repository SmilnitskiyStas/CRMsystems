"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";

type ProductStatus = "Active" | "Inactive";

type Product = {
  article: string;
  barcode: string;
  name: string;
  category: string;
  unit: string;
  status: ProductStatus;
};

const initialProducts: Product[] = [
  {
    article: "ART-10001",
    barcode: "4901234567890",
    name: "Organic Whole Milk 1L",
    category: "Dairy",
    unit: "PCS",
    status: "Active",
  },
  {
    article: "ART-10002",
    barcode: "4901234567891",
    name: "Sourdough Bread Loaf",
    category: "Bakery",
    unit: "PCS",
    status: "Active",
  },
  {
    article: "ART-10003",
    barcode: "4901234567892",
    name: "Fresh Chicken Breast 500g",
    category: "Meat",
    unit: "KG",
    status: "Active",
  },
  {
    article: "ART-10004",
    barcode: "4901234567893",
    name: "Greek Yogurt 200g",
    category: "Dairy",
    unit: "PCS",
    status: "Active",
  },
  {
    article: "ART-10005",
    barcode: "4901234567894",
    name: "Orange Juice 1L",
    category: "Beverages",
    unit: "PCS",
    status: "Active",
  },
  {
    article: "ART-10006",
    barcode: "4901234567895",
    name: "Frozen Pizza Margherita",
    category: "Frozen",
    unit: "PCS",
    status: "Active",
  },
  {
    article: "ART-10007",
    barcode: "4901234567896",
    name: "Mixed Salad Pack 250g",
    category: "Produce",
    unit: "PACKS",
    status: "Active",
  },
  {
    article: "ART-10008",
    barcode: "4901234567897",
    name: "Cheddar Cheese Block 300g",
    category: "Dairy",
    unit: "PCS",
    status: "Active",
  },
  {
    article: "ART-10009",
    barcode: "4901234567898",
    name: "Tomato Ketchup 500ml",
    category: "Condiments",
    unit: "PCS",
    status: "Inactive",
  },
  {
    article: "ART-10010",
    barcode: "4901234567899",
    name: "Potato Chips Sea Salt",
    category: "Snacks",
    unit: "PACKS",
    status: "Active",
  },
];

const initialCategories = Array.from(
  new Set(initialProducts.map((product) => product.category)),
).sort((left, right) => left.localeCompare(right));

const emptyForm: Product = {
  article: "",
  barcode: "",
  name: "",
  category: "",
  unit: "PCS",
  status: "Active",
};

function statusPill(status: ProductStatus) {
  return status === "Active"
    ? "inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-status-success"
    : "inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-ink-500";
}

type CustomSelectProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  placeholder?: string;
};

function CustomSelect({
  label,
  value,
  options,
  onChange,
  placeholder,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [menuRect, setMenuRect] = useState<{
    top: number;
    left: number;
    width: number;
  } | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  function updateMenuPosition() {
    if (!triggerRef.current) {
      return;
    }

    const rect = triggerRef.current.getBoundingClientRect();

    setMenuRect({
      top: rect.bottom + 8,
      left: rect.left,
      width: rect.width,
    });
  }

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;

      if (!rootRef.current?.contains(target) && !menuRef.current?.contains(target)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    updateMenuPosition();

    function handleViewportChange() {
      updateMenuPosition();
    }

    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);

    return () => {
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className="relative grid gap-2">
      <span className="text-sm font-semibold">{label}</span>

      <button
        ref={triggerRef}
        type="button"
        onClick={() =>
          setIsOpen((current) => {
            const next = !current;

            if (!current) {
              requestAnimationFrame(() => updateMenuPosition());
            }

            return next;
          })
        }
        className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-sm transition ${
          isOpen
            ? "border-brand-active bg-teal-50/60 shadow-[0_0_0_4px_rgba(39,179,167,0.12)]"
            : "border-app-border bg-white hover:border-brand-active/40"
        }`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className={value ? "font-medium text-ink-900" : "text-ink-500"}>
          {value || placeholder || ""}
        </span>
        <span
          className={`text-xs font-bold text-ink-500 transition ${isOpen ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>

      {isOpen && menuRect
        ? createPortal(
            <div
              ref={menuRef}
              className="fixed z-[100] overflow-hidden rounded-2xl border border-app-border bg-white shadow-card"
              style={{
                top: menuRect.top,
                left: menuRect.left,
                width: menuRect.width,
              }}
            >
              <div role="listbox" aria-label={label} className="max-h-56 overflow-y-auto p-2">
                {options.map((option) => {
                  const isSelected = option === value;

                  return (
                    <button
                      key={option}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onChange(option);
                        setIsOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        isSelected
                          ? "bg-teal-50 font-semibold text-brand-strong"
                          : "text-ink-700 hover:bg-app-subtle"
                      }`}
                    >
                      <span>{option}</span>
                      {isSelected ? <span className="text-xs font-bold">OK</span> : null}
                    </button>
                  );
                })}
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

type ProductsPageProps = {
  locale: Locale;
  messages: Messages;
};

export function ProductsPage({ locale, messages }: ProductsPageProps) {
  const copy = messages.products;
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categoryOptions, setCategoryOptions] = useState<string[]>(initialCategories);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(copy.catalog.categoryAll);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCategoriesModalOpen, setIsCategoriesModalOpen] = useState(false);
  const [isCategoryCreateOpen, setIsCategoryCreateOpen] = useState(false);
  const [form, setForm] = useState<Product>(emptyForm);
  const [error, setError] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [categoryError, setCategoryError] = useState("");

  const categories = useMemo(
    () => [copy.catalog.categoryAll, ...categoryOptions],
    [copy.catalog.categoryAll, categoryOptions],
  );

  const categoryStats = useMemo(() => {
    const counts = products.reduce((map, product) => {
      map.set(product.category, (map.get(product.category) ?? 0) + 1);
      return map;
    }, new Map<string, number>());

    return categoryOptions
      .map((name) => ({ name, count: counts.get(name) ?? 0 }))
      .sort((left, right) => left.name.localeCompare(right.name));
  }, [categoryOptions, products]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        search.trim() === "" ||
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.article.toLowerCase().includes(search.toLowerCase()) ||
        product.barcode.includes(search);

      const matchesCategory =
        categoryFilter === copy.catalog.categoryAll || product.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [categoryFilter, copy.catalog.categoryAll, products, search]);

  function updateForm<K extends keyof Product>(key: K, value: Product[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function openModal() {
    setError("");
    setForm(emptyForm);
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setError("");
  }

  function closeCategoriesModal() {
    setIsCategoriesModalOpen(false);
    setIsCategoryCreateOpen(false);
    setCategoryError("");
    setNewCategoryName("");
  }

  function handleAddProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.name || !form.article || !form.barcode || !form.category) {
      setError(copy.errors.required);
      return;
    }

    const duplicateBarcode = products.some((product) => product.barcode === form.barcode);

    if (duplicateBarcode) {
      setError(copy.errors.duplicateBarcode);
      return;
    }

    setProducts((current) => [form, ...current]);
    closeModal();
  }

  function handleAddCategory(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = newCategoryName.trim();

    if (!trimmedName) {
      setCategoryError(copy.errors.emptyCategory);
      return;
    }

    const alreadyExists = categoryOptions.some(
      (category) => category.toLowerCase() === trimmedName.toLowerCase(),
    );

    if (alreadyExists) {
      setCategoryError(copy.errors.duplicateCategory);
      return;
    }

    setCategoryOptions((current) =>
      [...current, trimmedName].sort((left, right) => left.localeCompare(right)),
    );
    setForm((current) => ({
      ...current,
      category: current.category || trimmedName,
    }));
    setNewCategoryName("");
    setCategoryError("");
    setIsCategoryCreateOpen(false);
  }

  return (
    <AppShell
      activePath={`/${locale}/products`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <div className="mb-6 grid gap-3 sm:grid-cols-3">
            <article className="card-surface flex min-h-[92px] flex-col justify-between p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-700">
                  {copy.summary.totalProducts}
                </div>
              </div>
              <div className="text-[1.75rem] font-bold leading-none">{products.length}</div>
            </article>

            <article className="card-surface flex min-h-[92px] flex-col justify-between p-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-700">
                  {copy.summary.active}
                </div>
              </div>
              <div className="text-[1.75rem] font-bold leading-none">
                {products.filter((product) => product.status === "Active").length}
              </div>
            </article>

            <button
              type="button"
              onClick={() => setIsCategoriesModalOpen(true)}
              className="card-surface flex min-h-[92px] flex-col justify-between p-3.5 text-left transition hover:border-brand-active/40 hover:bg-app-subtle"
              aria-label={copy.summary.categories}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-[11px] font-bold uppercase tracking-[0.06em] text-ink-700">
                  {copy.summary.categories}
                </div>
                <span
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-brand-active/15 bg-teal-50 text-sm font-bold text-brand-strong"
                  aria-hidden="true"
                  title={copy.summary.categories}
                >
                  →
                </span>
              </div>
              <div className="text-[1.75rem] font-bold leading-none">
                {categoryOptions.length}
              </div>
            </button>
        </div>

        <article className="card-surface min-w-0 overflow-hidden p-5">
          <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <h3 className="text-2xl font-semibold">{copy.catalog.title}</h3>
            </div>

            <button type="button" onClick={openModal} className="btn-primary">
              <span className="text-base leading-none">+</span>
              {copy.actions.add}
            </button>
          </div>

          <div className="mb-5 grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_220px]">
            <label className="flex min-w-0 items-center gap-3 rounded-2xl border border-app-border bg-white px-4 py-3 text-ink-500">
              <span>{messages.appShell.searchLabel}</span>
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={copy.catalog.searchPlaceholder}
                className="min-w-0 flex-1 border-none bg-transparent p-0 text-sm shadow-none ring-0 placeholder:text-ink-500 focus:ring-0"
              />
            </label>

            <label className="min-w-0">
              <span className="sr-only">Category</span>
              <select
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
                className="h-full w-full rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-app-border">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-app-border bg-white">
                <thead className="bg-app-subtle">
                  <tr className="text-left text-xs font-bold uppercase tracking-[0.06em] text-ink-700">
                    <th className="px-5 py-4">{copy.table.article}</th>
                    <th className="px-5 py-4">{copy.table.barcode}</th>
                    <th className="px-5 py-4">{copy.table.productName}</th>
                    <th className="px-5 py-4">{copy.table.category}</th>
                    <th className="px-5 py-4">{copy.table.unit}</th>
                    <th className="px-5 py-4">{copy.table.status}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border text-sm">
                  {filteredProducts.map((product) => (
                    <tr key={product.barcode} className="hover:bg-app-subtle/70">
                      <td className="px-5 py-4 font-medium">{product.article}</td>
                      <td className="px-5 py-4 text-ink-700">{product.barcode}</td>
                      <td className="px-5 py-4">
                        <div className="font-semibold">{product.name}</div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-ink-900">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-ink-700">{product.unit}</td>
                      <td className="px-5 py-4">
                        <span className={statusPill(product.status)}>
                          {product.status === "Active"
                            ? copy.statusValues.active
                            : copy.statusValues.inactive}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-10 text-center text-ink-700">
                        {copy.catalog.empty}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>
        </article>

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

              <form className="grid gap-4 md:grid-cols-2" onSubmit={handleAddProduct}>
                <label className="grid gap-2 md:col-span-2">
                  <span className="text-sm font-semibold">{copy.form.productName}</span>
                  <input
                    value={form.name}
                    onChange={(event) => updateForm("name", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.productName}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.article}</span>
                  <input
                    value={form.article}
                    onChange={(event) => updateForm("article", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.article}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.barcode}</span>
                  <input
                    value={form.barcode}
                    onChange={(event) => updateForm("barcode", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.barcode}
                  />
                </label>

                <CustomSelect
                  label={copy.form.category}
                  value={form.category}
                  options={categoryOptions}
                  placeholder={copy.form.placeholders.category}
                  onChange={(value) => updateForm("category", value)}
                />

                <CustomSelect
                  label={copy.form.unit}
                  value={form.unit}
                  options={["PCS", "KG", "PACKS", "BOX", "L"]}
                  onChange={(value) => updateForm("unit", value)}
                />

                <CustomSelect
                  label={copy.form.status}
                  value={
                    form.status === "Active"
                      ? copy.statusValues.active
                      : copy.statusValues.inactive
                  }
                  options={[copy.statusValues.active, copy.statusValues.inactive]}
                  onChange={(value) =>
                    updateForm(
                      "status",
                      value === copy.statusValues.active ? "Active" : "Inactive",
                    )
                  }
                />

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

        {isCategoriesModalOpen ? (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/45 px-4 py-8">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-card bg-white p-6 shadow-card">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-brand-strong">
                    {copy.modal.categoriesEyebrow}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold">{copy.modal.categoriesTitle}</h3>
                  <p className="mt-2 text-sm text-ink-700">{copy.modal.categoriesSubtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={closeCategoriesModal}
                  className="btn-utility"
                >
                  {copy.modal.closeCategories}
                </button>
              </div>

              <div className="mb-4">
                {!isCategoryCreateOpen ? (
                  <button
                    type="button"
                    onClick={() => {
                      setIsCategoryCreateOpen(true);
                      setCategoryError("");
                    }}
                    className="btn-primary"
                  >
                    {copy.modal.openCategoryCreate}
                  </button>
                ) : (
                  <form
                    className="rounded-[18px] border border-dashed border-app-border bg-white p-4"
                    onSubmit={handleAddCategory}
                  >
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div className="font-semibold text-ink-900">
                        {copy.modal.newCategoryTitle}
                      </div>
                      <button
                        type="button"
                        className="btn-utility"
                        onClick={() => {
                          setIsCategoryCreateOpen(false);
                          setCategoryError("");
                          setNewCategoryName("");
                        }}
                      >
                        {copy.actions.cancel}
                      </button>
                    </div>

                    <div className="flex flex-col gap-3 md:flex-row">
                      <input
                        value={newCategoryName}
                        onChange={(event) => setNewCategoryName(event.target.value)}
                        className="min-w-0 flex-1 rounded-2xl border border-app-border px-4 py-3 text-sm"
                        placeholder={copy.modal.newCategoryPlaceholder}
                      />
                      <button type="submit" className="btn-primary">
                        {copy.modal.saveCategory}
                      </button>
                    </div>

                    {categoryError ? (
                      <div className="mt-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-status-critical">
                        {categoryError}
                      </div>
                    ) : null}
                  </form>
                )}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {categoryStats.map((category) => (
                  <article
                    key={category.name}
                    className="rounded-[18px] border border-app-border bg-app-subtle p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="font-semibold text-ink-900">{category.name}</div>
                      <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-ink-700 shadow-soft">
                        {category.count}
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-ink-700">
                      {category.count} {copy.modal.categoryProductsCount}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </section>
    </AppShell>
  );
}
