"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Skeleton } from '@/components/ui/Skeleton';
import { createAdminUser, fetchAdminUsers, type AdminUserItem, updateAdminUser } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { canManageUsers } from '@/lib/roles';

const roleOptions: Array<AdminUserItem['role']> = ['user', 'moderator', 'analyst', 'admin', 'super_admin'];

export default function AdminUsersPage() {
    const { user } = useAuth();
    const [users, setUsers] = useState<AdminUserItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [busyId, setBusyId] = useState<number | null>(null);

    const [form, setForm] = useState({
        username: '',
        email: '',
        password: '',
        role: 'user' as AdminUserItem['role'],
        position: '',
        is_staff: false,
        is_superuser: false,
        is_active: true,
    });

    async function loadUsers() {
        const payload = await fetchAdminUsers();
        setUsers(payload);
    }

    useEffect(() => {
        let active = true;

        if (!canManageUsers(user)) {
            setIsLoading(false);
            return;
        }

        loadUsers()
            .catch((err) => {
                if (active) {
                    setError(err instanceof Error ? err.message : 'Не удалось загрузить пользователей');
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [user]);

    const forbidden = user && !canManageUsers(user);

    async function handleCreateUser(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);

        try {
            await createAdminUser(form);
            setForm({
                username: '',
                email: '',
                password: '',
                role: 'user',
                position: '',
                is_staff: false,
                is_superuser: false,
                is_active: true,
            });
            await loadUsers();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Не удалось создать аккаунт');
        }
    }

    async function handleRoleChange(target: AdminUserItem, role: AdminUserItem['role']) {
        setBusyId(target.id);
        setError(null);
        try {
            await updateAdminUser(target.id, { role });
            await loadUsers();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Не удалось обновить роль');
        } finally {
            setBusyId(null);
        }
    }

    async function handleToggleActive(target: AdminUserItem) {
        setBusyId(target.id);
        setError(null);
        try {
            await updateAdminUser(target.id, { is_active: !target.is_active });
            await loadUsers();
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Не удалось обновить пользователя');
        } finally {
            setBusyId(null);
        }
    }

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h1 className="text-2xl font-semibold text-textPrimary sm:text-3xl">Управление аккаунтами</h1>
                    <div className="flex items-center gap-3 text-sm">
                        <Link href="/admin/reviews" className="font-medium text-secondary transition hover:text-primary">Модерация</Link>
                        <Link href="/admin/analytics" className="font-medium text-secondary transition hover:text-primary">Аналитика</Link>
                    </div>
                </div>

                {!user ? (
                    <div className="rounded-2xl bg-surface p-6 text-textSecondary shadow-surface">Войдите в аккаунт администратора.</div>
                ) : forbidden ? (
                    <div className="rounded-2xl bg-surface p-6 text-textSecondary shadow-surface">Доступ закрыт. Нужна роль admin или super_admin.</div>
                ) : (
                    <>
                        <section className="rounded-2xl border border-slate-200 bg-white p-5">
                            <h2 className="text-xl font-semibold text-textPrimary">Создать аккаунт сотрудника</h2>
                            <form onSubmit={handleCreateUser} className="mt-4 grid gap-3 md:grid-cols-2">
                                <input
                                    required
                                    value={form.username}
                                    onChange={(event) => setForm((prev) => ({ ...prev, username: event.target.value }))}
                                    placeholder="username"
                                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                                />
                                <input
                                    required
                                    type="email"
                                    value={form.email}
                                    onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                                    placeholder="email"
                                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                                />
                                <input
                                    required
                                    minLength={8}
                                    type="password"
                                    value={form.password}
                                    onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                                    placeholder="пароль"
                                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                                />
                                <input
                                    value={form.position}
                                    onChange={(event) => setForm((prev) => ({ ...prev, position: event.target.value }))}
                                    placeholder="должность"
                                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                                />
                                <select
                                    value={form.role}
                                    onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value as AdminUserItem['role'] }))}
                                    className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
                                >
                                    {roleOptions.map((role) => (
                                        <option key={role} value={role}>{role}</option>
                                    ))}
                                </select>
                                <div className="flex items-center gap-4 text-sm text-textSecondary">
                                    <label className="inline-flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={form.is_staff}
                                            onChange={(event) => setForm((prev) => ({ ...prev, is_staff: event.target.checked }))}
                                        />
                                        staff
                                    </label>
                                    <label className="inline-flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            checked={form.is_superuser}
                                            onChange={(event) => setForm((prev) => ({ ...prev, is_superuser: event.target.checked }))}
                                        />
                                        superuser
                                    </label>
                                </div>

                                <div className="md:col-span-2">
                                    <button type="submit" className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-secondary">
                                        Создать аккаунт
                                    </button>
                                </div>
                            </form>
                            {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
                        </section>

                        <section className="rounded-2xl border border-slate-200 bg-white p-5">
                            <h2 className="text-xl font-semibold text-textPrimary">Список аккаунтов</h2>
                            {isLoading ? (
                                <div className="mt-4 space-y-3">
                                    {Array.from({ length: 4 }).map((_, idx) => (
                                        <Skeleton key={idx.toString()} className="h-16 w-full" />
                                    ))}
                                </div>
                            ) : (
                                <div className="mt-4 space-y-3">
                                    {users.map((item) => (
                                        <article key={item.id} className="rounded-xl border border-slate-200 p-3">
                                            <div className="flex flex-wrap items-center justify-between gap-3">
                                                <div>
                                                    <p className="text-sm font-medium text-textPrimary">{item.username}</p>
                                                    <p className="text-xs text-textSecondary">{item.email} {item.position ? `· ${item.position}` : ''}</p>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <select
                                                        value={item.role}
                                                        disabled={busyId === item.id}
                                                        onChange={(event) => handleRoleChange(item, event.target.value as AdminUserItem['role'])}
                                                        className="rounded-lg border border-slate-200 px-2 py-1 text-sm"
                                                    >
                                                        {roleOptions.map((role) => (
                                                            <option key={role} value={role}>{role}</option>
                                                        ))}
                                                    </select>
                                                    <button
                                                        type="button"
                                                        disabled={busyId === item.id}
                                                        onClick={() => handleToggleActive(item)}
                                                        className="rounded-lg border border-slate-200 px-2 py-1 text-sm transition hover:bg-slate-50"
                                                    >
                                                        {item.is_active ? 'Деактивировать' : 'Активировать'}
                                                    </button>
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}
