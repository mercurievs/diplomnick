"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Skeleton } from '@/components/ui/Skeleton';
import { changePassword, fetchMyReviews, type ModerationReview } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function ProfilePage() {
    const { user, logout } = useAuth();
    const { addToast } = useToast();
    const [reviews, setReviews] = useState<ModerationReview[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [oldPw, setOldPw] = useState('');
    const [newPw, setNewPw] = useState('');
    const [pwSubmitting, setPwSubmitting] = useState(false);

    useEffect(() => {
        let active = true;

        if (!user) {
            setIsLoading(false);
            return;
        }

        fetchMyReviews()
            .then((data) => { if (active) setReviews(data); })
            .finally(() => { if (active) setIsLoading(false); });

        return () => { active = false; };
    }, [user]);

    async function handleChangePassword(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setPwSubmitting(true);
        try {
            await changePassword(oldPw, newPw);
            addToast('Пароль успешно изменён!', 'success');
            setOldPw('');
            setNewPw('');
        } catch (err) {
            addToast(err instanceof Error ? err.message : 'Ошибка', 'error');
        } finally {
            setPwSubmitting(false);
        }
    }

    const statusLabel = useMemo(() => ({
        pending: 'На модерации',
        approved: 'Одобрен',
        rejected: 'Отклонён',
    }), []);

    const statusColor = useMemo(() => ({
        pending: 'bg-amber-50 text-amber-800',
        approved: 'bg-emerald-50 text-emerald-800',
        rejected: 'bg-rose-50 text-rose-800',
    }), []);

    if (!user) {
        return (
            <div className="page-enter">
                <Header />
                <main className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8">
                    <p className="text-textSecondary">
                        Войдите, чтобы увидеть профиль.{' '}
                        <Link href="/login" className="text-secondary underline">Войти</Link>
                    </p>
                </main>
            </div>
        );
    }

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-2xl font-semibold text-textPrimary sm:text-3xl">Профиль</h1>

                {/* User info */}
                <section className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2">
                    <div>
                        <p className="text-sm text-textSecondary">Логин</p>
                        <p className="mt-1 text-lg font-medium text-textPrimary">{user.username}</p>
                    </div>
                    <div>
                        <p className="text-sm text-textSecondary">Email</p>
                        <p className="mt-1 text-lg font-medium text-textPrimary">{user.email}</p>
                    </div>
                    <div>
                        <p className="text-sm text-textSecondary">Роль</p>
                        <p className="mt-1 font-medium text-textPrimary capitalize">{user.role.replace('_', ' ')}</p>
                    </div>
                    {user.position ? (
                        <div>
                            <p className="text-sm text-textSecondary">Должность</p>
                            <p className="mt-1 font-medium text-textPrimary">{user.position}</p>
                        </div>
                    ) : null}
                    <div className="sm:col-span-2">
                        <button
                            type="button"
                            onClick={() => { logout(); }}
                            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                        >
                            Выйти из аккаунта
                        </button>
                    </div>
                </section>

                {/* Change password */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h2 className="text-xl font-semibold text-textPrimary">Изменить пароль</h2>
                    <form onSubmit={handleChangePassword} className="mt-4 grid gap-3 sm:max-w-md">
                        <input
                            required
                            type="password"
                            placeholder="Текущий пароль"
                            value={oldPw}
                            onChange={(e) => setOldPw(e.target.value)}
                            className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-secondary transition focus:ring-2"
                        />
                        <input
                            required
                            minLength={8}
                            type="password"
                            placeholder="Новый пароль (мин. 8 символов)"
                            value={newPw}
                            onChange={(e) => setNewPw(e.target.value)}
                            className="rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-secondary transition focus:ring-2"
                        />
                        <button
                            type="submit"
                            disabled={pwSubmitting}
                            className="h-10 rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-secondary disabled:opacity-60"
                        >
                            {pwSubmitting ? 'Сохраняем...' : 'Сохранить'}
                        </button>
                    </form>
                </section>

                {/* My reviews */}
                <section className="rounded-2xl border border-slate-200 bg-white p-6">
                    <h2 className="text-xl font-semibold text-textPrimary">Мои отзывы</h2>

                    {isLoading ? (
                        <div className="mt-4 space-y-3">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <Skeleton key={i.toString()} className="h-20 w-full" />
                            ))}
                        </div>
                    ) : reviews.length === 0 ? (
                        <p className="mt-4 text-sm text-textSecondary">Вы ещё не оставляли отзывов.</p>
                    ) : (
                        <div className="mt-4 space-y-3">
                            {reviews.map((review) => (
                                <article key={review.id} className="rounded-xl border border-slate-200 p-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <p className="text-sm font-medium text-textPrimary">★ {review.rating} / 5</p>
                                        <span className={`rounded-full px-2 py-1 text-xs font-medium ${statusColor[review.moderation_status]}`}>
                                            {statusLabel[review.moderation_status]}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-sm text-textSecondary">{review.comment}</p>
                                    <p className="mt-2 text-xs text-textSecondary">
                                        {new Date(review.created_at).toLocaleDateString('ru-RU')}
                                    </p>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}
