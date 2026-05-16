"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Skeleton } from '@/components/ui/Skeleton';
import { fetchModerationReviews, moderateReview, type ModerationReview } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { canAccessModeration } from '@/lib/roles';

type StatusFilter = 'pending' | 'approved' | 'rejected';

export default function AdminReviewsModerationPage() {
    const { user } = useAuth();
    const [status, setStatus] = useState<StatusFilter>('pending');
    const [reviews, setReviews] = useState<ModerationReview[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [busyId, setBusyId] = useState<number | null>(null);

    useEffect(() => {
        let active = true;

        if (!canAccessModeration(user)) {
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setError(null);

        fetchModerationReviews(status)
            .then((payload) => {
                if (active) {
                    setReviews(payload);
                }
            })
            .catch((err) => {
                if (active) {
                    setError(err instanceof Error ? err.message : 'Не удалось загрузить список отзывов');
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
    }, [status, user]);

    const forbidden = user && !canAccessModeration(user);

    async function handleModerationAction(reviewId: number, target: 'approved' | 'rejected') {
        setBusyId(reviewId);
        setError(null);
        try {
            await moderateReview(reviewId, target);
            const next = await fetchModerationReviews(status);
            setReviews(next);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ошибка модерации');
        } finally {
            setBusyId(null);
        }
    }

    const title = useMemo(() => {
        if (status === 'pending') {
            return 'Ожидают модерации';
        }
        if (status === 'approved') {
            return 'Одобренные отзывы';
        }
        return 'Отклоненные отзывы';
    }, [status]);

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h1 className="text-2xl font-semibold text-textPrimary sm:text-3xl">Модерация отзывов</h1>
                    <Link href="/admin/analytics" className="text-sm font-medium text-secondary transition hover:text-primary">
                        К аналитике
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
                ) : (
                    <>
                        <section className="flex flex-wrap gap-2">
                            {(['pending', 'approved', 'rejected'] as const).map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => setStatus(item)}
                                    className={`rounded-xl px-4 py-2 text-sm font-medium transition ${status === item
                                        ? 'bg-primary text-white'
                                        : 'border border-slate-200 bg-white text-textPrimary hover:bg-slate-50'
                                        }`}
                                >
                                    {item}
                                </button>
                            ))}
                        </section>

                        <section className="rounded-2xl border border-slate-200 bg-white p-5">
                            <h2 className="text-xl font-semibold text-textPrimary">{title}</h2>

                            {isLoading ? (
                                <div className="mt-4 space-y-3">
                                    {Array.from({ length: 4 }).map((_, idx) => (
                                        <Skeleton key={idx.toString()} className="h-24 w-full" />
                                    ))}
                                </div>
                            ) : error ? (
                                <p className="mt-4 text-sm text-red-600">{error}</p>
                            ) : reviews.length === 0 ? (
                                <p className="mt-4 text-sm text-textSecondary">Отзывов в этой категории пока нет.</p>
                            ) : (
                                <div className="mt-4 space-y-3">
                                    {reviews.map((review) => (
                                        <article key={review.id} className="rounded-xl border border-slate-200 p-4">
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <p className="text-sm font-medium text-textPrimary">{review.user}</p>
                                                <span className="text-sm text-secondary">★ {review.rating}</span>
                                            </div>
                                            <p className="mt-2 text-sm text-textSecondary">{review.comment}</p>
                                            <p className="mt-2 text-xs text-textSecondary">
                                                Статус: {review.moderation_status} · {new Date(review.created_at).toLocaleString('ru-RU')}
                                            </p>

                                            {status === 'pending' ? (
                                                <div className="mt-3 flex items-center gap-2">
                                                    <button
                                                        type="button"
                                                        disabled={busyId === review.id}
                                                        onClick={() => handleModerationAction(review.id, 'approved')}
                                                        className="rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-60"
                                                    >
                                                        Одобрить
                                                    </button>
                                                    <button
                                                        type="button"
                                                        disabled={busyId === review.id}
                                                        onClick={() => handleModerationAction(review.id, 'rejected')}
                                                        className="rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-rose-700 disabled:opacity-60"
                                                    >
                                                        Отклонить
                                                    </button>
                                                </div>
                                            ) : null}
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
