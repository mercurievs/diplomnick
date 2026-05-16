"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Skeleton } from '@/components/ui/Skeleton';
import { fetchAnalyticsOverview, type AnalyticsOverview } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { canAccessAnalytics } from '@/lib/roles';

export default function AdminAnalyticsPage() {
    const { user } = useAuth();
    const [data, setData] = useState<AnalyticsOverview | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        if (!canAccessAnalytics(user)) {
            return;
        }

        fetchAnalyticsOverview()
            .then((payload) => {
                if (active) {
                    setData(payload);
                }
            })
            .catch((err) => {
                if (active) {
                    setError(err instanceof Error ? err.message : 'Не удалось загрузить аналитику');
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

    const forbidden = user && !canAccessAnalytics(user);

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h1 className="text-2xl font-semibold text-textPrimary sm:text-3xl">Админ аналитика</h1>
                    <Link href="/admin/reviews" className="text-sm font-medium text-secondary transition hover:text-primary">
                        К модерации отзывов
                    </Link>
                </div>

                {!user ? (
                    <div className="rounded-2xl bg-surface p-6 text-textSecondary shadow-surface">
                        Войдите в аккаунт администратора.
                    </div>
                ) : forbidden ? (
                    <div className="rounded-2xl bg-surface p-6 text-textSecondary shadow-surface">
                        Доступ закрыт. Эта страница доступна только администраторам.
                    </div>
                ) : isLoading ? (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {Array.from({ length: 8 }).map((_, idx) => (
                            <Skeleton key={idx.toString()} className="h-28 w-full" />
                        ))}
                    </div>
                ) : error || !data ? (
                    <div className="rounded-2xl bg-surface p-6 text-red-600 shadow-surface">
                        {error ?? 'Нет данных'}
                    </div>
                ) : (
                    <>
                        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                <p className="text-sm text-textSecondary">Всего заведений</p>
                                <p className="mt-2 text-2xl font-semibold text-textPrimary">{data.restaurants_total}</p>
                            </div>
                            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                <p className="text-sm text-textSecondary">Пользователи</p>
                                <p className="mt-2 text-2xl font-semibold text-textPrimary">{data.users_total}</p>
                            </div>
                            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                <p className="text-sm text-textSecondary">Отзывы всего</p>
                                <p className="mt-2 text-2xl font-semibold text-textPrimary">{data.reviews_total}</p>
                            </div>
                            <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                <p className="text-sm text-textSecondary">Событий за 7 дней</p>
                                <p className="mt-2 text-2xl font-semibold text-textPrimary">{data.events_last_7_days}</p>
                            </div>
                            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
                                <p className="text-sm text-amber-800">Отзывы в ожидании</p>
                                <p className="mt-2 text-2xl font-semibold text-amber-900">{data.reviews_pending}</p>
                            </div>
                            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4">
                                <p className="text-sm text-emerald-800">Одобрено</p>
                                <p className="mt-2 text-2xl font-semibold text-emerald-900">{data.reviews_approved}</p>
                            </div>
                        </section>

                        <section className="grid gap-6 lg:grid-cols-2">
                            <article className="rounded-2xl border border-slate-200 bg-white p-5">
                                <h2 className="text-xl font-semibold text-textPrimary">Топ заведений по просмотрам</h2>
                                <div className="mt-4 space-y-3">
                                    {data.top_restaurants_by_views.map((item) => (
                                        <div key={item.slug} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                                            <span className="text-sm text-textPrimary">{item.name}</span>
                                            <span className="text-sm font-semibold text-secondary">{item.view_count}</span>
                                        </div>
                                    ))}
                                </div>
                            </article>

                            <article className="rounded-2xl border border-slate-200 bg-white p-5">
                                <h2 className="text-xl font-semibold text-textPrimary">События за 7 дней</h2>
                                <div className="mt-4 space-y-3">
                                    {data.events_breakdown_last_7_days.map((item) => (
                                        <div key={item.event_type} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2">
                                            <span className="text-sm text-textPrimary">{item.event_type}</span>
                                            <span className="text-sm font-semibold text-secondary">{item.total}</span>
                                        </div>
                                    ))}
                                </div>
                            </article>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}
