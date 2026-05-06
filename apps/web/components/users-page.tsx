"use client";

import { useMemo, useState } from "react";
import type { Locale, Messages } from "../lib/i18n";
import { AppShell } from "./app-shell";
import { storeRecords } from "./stores-data";

type UserRole = "admin" | "store_manager" | "manager" | "user";
type UserStatus = "active" | "inactive";

type UserRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  store: string;
  telegramId: string;
  role: UserRole;
  status: UserStatus;
};

const initialUsers: UserRecord[] = [
  {
    id: "usr-001",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah@crm.com",
    store: "Downtown Metro",
    telegramId: "123456789",
    role: "admin",
    status: "active",
  },
  {
    id: "usr-002",
    firstName: "Mike",
    lastName: "Chen",
    email: "mike@crm.com",
    store: "Westside Plaza",
    telegramId: "234567890",
    role: "store_manager",
    status: "active",
  },
  {
    id: "usr-003",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily@crm.com",
    store: "Harbor Point",
    telegramId: "345678901",
    role: "manager",
    status: "active",
  },
  {
    id: "usr-004",
    firstName: "James",
    lastName: "Wilson",
    email: "james@crm.com",
    store: "Midtown Express",
    telegramId: "456789012",
    role: "user",
    status: "inactive",
  },
  {
    id: "usr-005",
    firstName: "Ana",
    lastName: "Martinez",
    email: "ana@crm.com",
    store: "Sunrise Mall",
    telegramId: "567890123",
    role: "user",
    status: "active",
  },
  {
    id: "usr-006",
    firstName: "Tom",
    lastName: "Baker",
    email: "tom@crm.com",
    store: "Downtown Metro",
    telegramId: "678901234",
    role: "user",
    status: "active",
  },
  {
    id: "usr-007",
    firstName: "Lisa",
    lastName: "Park",
    email: "lisa@crm.com",
    store: "Westside Plaza",
    telegramId: "789012345",
    role: "manager",
    status: "active",
  },
];

type UserForm = {
  firstName: string;
  lastName: string;
  email: string;
  store: string;
  telegramId: string;
  role: UserRole;
  status: UserStatus;
};

const emptyForm: UserForm = {
  firstName: "",
  lastName: "",
  email: "",
  store: storeRecords[0]?.name ?? "",
  telegramId: "",
  role: "user",
  status: "active",
};

function initials(user: Pick<UserRecord, "firstName" | "lastName">) {
  return `${user.firstName[0] ?? ""}${user.lastName[0] ?? ""}`.toUpperCase();
}

function rolePillClass(role: UserRole) {
  const map: Record<UserRole, string> = {
    admin: "bg-rose-50 text-status-critical",
    store_manager: "bg-violet-50 text-status-violet",
    manager: "bg-blue-50 text-status-info",
    user: "bg-slate-100 text-ink-700",
  };

  return `inline-flex rounded-lg px-3 py-1 text-xs font-semibold ${map[role]}`;
}

function statusPillClass(status: UserStatus) {
  return status === "active"
    ? "inline-flex items-center gap-2 text-status-success"
    : "inline-flex items-center gap-2 text-ink-500";
}

function TelegramIcon() {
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
      <path d="M21 4 3 11.53l6.58 2.31L18 7.5l-6.34 7.15.24 5.35 3.2-4.06 4.3 3.06L21 4Z" />
    </svg>
  );
}

function StatusIcon({ status }: { status: UserStatus }) {
  return status === "active" ? (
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
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.3 2.3 4.7-4.8" />
    </svg>
  ) : (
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
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </svg>
  );
}

function EditIcon() {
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
      <path d="M12 20h9" />
      <path d="m16.5 3.5 4 4L7 21H3v-4L16.5 3.5Z" />
    </svg>
  );
}

type UsersPageProps = {
  locale: Locale;
  messages: Messages;
};

export function UsersPage({ locale, messages }: UsersPageProps) {
  const copy = messages.users;
  const [users, setUsers] = useState<UserRecord[]>(initialUsers);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState(copy.filters.allRoles);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [form, setForm] = useState<UserForm>(emptyForm);
  const [error, setError] = useState("");

  const roleOptions = [
    copy.filters.allRoles,
    copy.roles.admin,
    copy.roles.storeManager,
    copy.roles.manager,
    copy.roles.user,
  ];

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return users.filter((user) => {
      const matchesSearch =
        normalizedSearch === "" ||
        `${user.firstName} ${user.lastName}`.toLowerCase().includes(normalizedSearch) ||
        user.email.toLowerCase().includes(normalizedSearch) ||
        user.store.toLowerCase().includes(normalizedSearch) ||
        user.telegramId.includes(search);

      const translatedRole = {
        admin: copy.roles.admin,
        store_manager: copy.roles.storeManager,
        manager: copy.roles.manager,
        user: copy.roles.user,
      }[user.role];

      const matchesRole = roleFilter === copy.filters.allRoles || translatedRole === roleFilter;

      return matchesSearch && matchesRole;
    });
  }, [copy.filters.allRoles, copy.roles.admin, copy.roles.manager, copy.roles.storeManager, copy.roles.user, roleFilter, search, users]);

  function openCreateModal() {
    setEditingUserId(null);
    setForm(emptyForm);
    setError("");
    setIsModalOpen(true);
  }

  function openEditModal(user: UserRecord) {
    setEditingUserId(user.id);
    setForm({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      store: user.store,
      telegramId: user.telegramId,
      role: user.role,
      status: user.status,
    });
    setError("");
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingUserId(null);
    setForm(emptyForm);
    setError("");
  }

  function updateForm<K extends keyof UserForm>(key: K, value: UserForm[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function handleSaveUser(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.firstName || !form.lastName || !form.email || !form.store || !form.telegramId) {
      setError(copy.errors.required);
      return;
    }

    const duplicateTelegramId = users.some(
      (user) =>
        user.telegramId === form.telegramId.trim() &&
        user.id !== editingUserId,
    );

    if (duplicateTelegramId) {
      setError(copy.errors.duplicateTelegramId);
      return;
    }

    if (editingUserId) {
      setUsers((current) =>
        current.map((user) =>
          user.id === editingUserId
            ? {
                ...user,
                firstName: form.firstName.trim(),
                lastName: form.lastName.trim(),
                email: form.email.trim(),
                store: form.store,
                telegramId: form.telegramId.trim(),
                role: form.role,
                status: form.status,
              }
            : user,
        ),
      );
    } else {
      setUsers((current) => [
        {
          id: `usr-${String(current.length + 1).padStart(3, "0")}`,
          firstName: form.firstName.trim(),
          lastName: form.lastName.trim(),
          email: form.email.trim(),
          store: form.store,
          telegramId: form.telegramId.trim(),
          role: form.role,
          status: form.status,
        },
        ...current,
      ]);
    }

    closeModal();
  }

  return (
    <AppShell
      activePath={`/${locale}/users`}
      locale={locale}
      messages={messages.appShell}
    >
      <section className="px-3.5 py-3.5 md:px-3.5">
        <article className="card-surface min-w-0 overflow-hidden p-5">
          <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
            <div>
              <h3 className="text-2xl font-semibold">{copy.directoryTitle}</h3>
              <p className="mt-1 text-sm text-ink-700">
                {filteredUsers.length} {copy.records}
              </p>
            </div>

            <button type="button" onClick={openCreateModal} className="btn-primary">
              <span className="text-base leading-none">+</span>
              {copy.actions.add}
            </button>
          </div>

          <div className="mb-5 grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,384px)_144px]">
            <label className="flex min-w-0 items-center gap-3 rounded-2xl border border-app-border bg-white px-4 py-3 text-ink-500">
              <span>{messages.appShell.searchLabel}</span>
              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={copy.searchPlaceholder}
                className="min-w-0 flex-1 border-none bg-transparent p-0 text-sm shadow-none ring-0 placeholder:text-ink-500 focus:ring-0"
              />
            </label>

            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
            >
              {roleOptions.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-hidden rounded-[20px] border border-app-border">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-app-border bg-white">
                <thead className="bg-white">
                  <tr className="text-left text-xs font-medium text-ink-700">
                    <th className="px-5 py-4">{copy.table.name}</th>
                    <th className="px-5 py-4">{copy.table.store}</th>
                    <th className="px-5 py-4">{copy.table.telegramId}</th>
                    <th className="px-5 py-4">{copy.table.role}</th>
                    <th className="px-5 py-4">{copy.table.status}</th>
                    <th className="px-5 py-4" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-app-border text-sm">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-app-subtle/70">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-4">
                          <div className="grid h-8 w-8 place-items-center rounded-full bg-teal-50 text-[11px] font-semibold text-brand-strong">
                            {initials(user)}
                          </div>
                          <div>
                            <div className="font-semibold text-ink-900">
                              {user.firstName} {user.lastName}
                            </div>
                            <div className="mt-1 text-xs text-ink-500">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-ink-900">{user.store}</td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-2 text-status-info">
                          <TelegramIcon />
                          <span className="text-ink-900">{user.telegramId}</span>
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={rolePillClass(user.role)}>
                          {{
                            admin: copy.roles.admin,
                            store_manager: copy.roles.storeManager,
                            manager: copy.roles.manager,
                            user: copy.roles.user,
                          }[user.role]}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={statusPillClass(user.status)}>
                          <StatusIcon status={user.status} />
                          <span>
                            {user.status === "active" ? copy.statuses.active : copy.statuses.inactive}
                          </span>
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => openEditModal(user)}
                          className="inline-flex text-ink-900 transition hover:text-brand-strong"
                          aria-label={copy.actions.edit}
                        >
                          <EditIcon />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-5 py-10 text-center text-ink-700">
                        {copy.empty}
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
                    {editingUserId ? copy.modal.editEyebrow : copy.modal.eyebrow}
                  </p>
                  <h3 className="mt-1 text-2xl font-semibold">
                    {editingUserId ? copy.modal.editTitle : copy.modal.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-700">{copy.modal.subtitle}</p>
                </div>

                <button type="button" onClick={closeModal} className="btn-utility">
                  {copy.actions.close}
                </button>
              </div>

              <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSaveUser}>
                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.firstName}</span>
                  <input
                    value={form.firstName}
                    onChange={(event) => updateForm("firstName", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.firstName}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.lastName}</span>
                  <input
                    value={form.lastName}
                    onChange={(event) => updateForm("lastName", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.lastName}
                  />
                </label>

                <label className="grid gap-2 md:col-span-2">
                  <span className="text-sm font-semibold">{copy.form.email}</span>
                  <input
                    value={form.email}
                    onChange={(event) => updateForm("email", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.email}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.store}</span>
                  <select
                    value={form.store}
                    onChange={(event) => updateForm("store", event.target.value)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    {storeRecords.map((store) => (
                      <option key={store.id} value={store.name}>
                        {store.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.telegramId}</span>
                  <input
                    value={form.telegramId}
                    onChange={(event) => updateForm("telegramId", event.target.value)}
                    className="rounded-2xl border border-app-border px-4 py-3 text-sm"
                    placeholder={copy.form.placeholders.telegramId}
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.role}</span>
                  <select
                    value={form.role}
                    onChange={(event) => updateForm("role", event.target.value as UserRole)}
                    className="rounded-2xl border border-app-border bg-white px-4 py-3 text-sm text-ink-900"
                  >
                    <option value="admin">{copy.roles.admin}</option>
                    <option value="store_manager">{copy.roles.storeManager}</option>
                    <option value="manager">{copy.roles.manager}</option>
                    <option value="user">{copy.roles.user}</option>
                  </select>
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">{copy.form.status}</span>
                  <select
                    value={form.status}
                    onChange={(event) => updateForm("status", event.target.value as UserStatus)}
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
                    {editingUserId ? copy.actions.saveChanges : copy.actions.save}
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
