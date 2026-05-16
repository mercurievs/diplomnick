"use client";

import Link from 'next/link';
import { use, useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { RatingBadge } from '@/components/ui/RatingBadge';
import { RestaurantMap } from '@/components/map/RestaurantMap';
import { ImageGallery } from '@/components/ui/ImageGallery';
import { addFavorite, createReview, fetchFavorites, fetchRestaurantById, removeFavorite, trackAnalyticsEvent } from '@/lib/api';
import {
    getBestMomentIdForRestaurant,
    getCurrentTimeSnapshot,
    getRestaurantRecommendation,
    smartMoments
} from '@/lib/recommendations';
import { getPrimaryVibe, getRestaurantVibes } from '@/lib/vibes';
import { Restaurant } from '@/types/restaurant';
import { Skeleton } from '@/components/ui/Skeleton';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

interface RestaurantPageProps {
    params: Promise<{ slug: string }>;
}

export default function RestaurantPage({ params }: RestaurantPageProps) {
    const { slug } = use(params);
    const { user } = useAuth();
    const { addToast } = useToast();
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);
    const [timeLabel, setTimeLabel] = useState('--:--');
    const [reviewText, setReviewText] = useState('');
    const [reviewRating, setReviewRating] = useState(5);
    const [reviewSubmitting, setReviewSubmitting] = useState(false);
    const [favoriteLoading, setFavoriteLoading] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        let active = true;

        async function loadRestaurant() {
            try {
                const payload = await fetchRestaurantById(slug);
                if (!active) {
                    return;
                }
                setRestaurant(payload);
                trackAnalyticsEvent('open_restaurant', {
                    restaurantSlug: payload.slug,
                    payload: {
                        cuisine: payload.cuisine,
                        priceLevel: payload.priceLevel,
                    },
                }).catch(() => undefined);
            } catch {
                if (active) {
                    setNotFound(true);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadRestaurant();

        return () => {
            active = false;
        };
    }, [slug]);

    useEffect(() => {
        const snapshot = getCurrentTimeSnapshot();
        setTimeLabel(snapshot.label);

        const intervalId = window.setInterval(() => {
            setTimeLabel(getCurrentTimeSnapshot().label);
        }, 60000);

        return () => {
            window.clearInterval(intervalId);
        };
    }, []);

    useEffect(() => {
        if (!user || !restaurant) {
            setIsFavorite(false);
            return;
        }

        fetchFavorites()
            .then((items) => setIsFavorite(items.some((item) => item.restaurant_slug === restaurant.slug)))
            .catch(() => setIsFavorite(false));
    }, [user, restaurant]);

    async function handleSubmitReview(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!restaurant) return;
        setReviewSubmitting(true);
        try {
            await createReview(restaurant.id, reviewRating, reviewText.trim());
            addToast('Спасибо! Отзыв отправлен на модерацию.', 'success');
            setReviewText('');
            const updated = await fetchRestaurantById(slug);
            setRestaurant(updated);
        } catch (error) {
            addToast(error instanceof Error ? error.message : 'Не удалось отправить отзыв', 'error');
        } finally {
            setReviewSubmitting(false);
        }
    }

    async function handleToggleFavorite() {
        if (!restaurant || !user) return;
        setFavoriteLoading(true);
        try {
            if (isFavorite) {
                await removeFavorite(restaurant.slug);
                setIsFavorite(false);
                addToast('Удалено из избранного', 'info');
            } else {
                await addFavorite(restaurant.id);
                setIsFavorite(true);
                trackAnalyticsEvent('add_favorite', {
                    restaurantSlug: restaurant.slug,
                    payload: {
                        cuisine: restaurant.cuisine,
                        priceLevel: restaurant.priceLevel,
                    },
                }).catch(() => undefined);
                addToast('Добавлено в избранное!', 'success');
            }
        } catch {
            addToast('Ошибка. Попробуйте ещё раз.', 'error');
        } finally {
            setFavoriteLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="page-enter">
                <Header />
                <main className="mx-auto max-w-7xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
                    <Skeleton className="h-10 w-40" />
                    <Skeleton className="h-[420px] w-full" />
                    <Skeleton className="h-64 w-full" />
                </main>
            </div>
        );
    }

    if (notFound || !restaurant) {
        return (
            <div className="page-enter">
                <Header />
                <main className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-surface p-8 shadow-surface">
                        <h1 className="text-2xl font-semibold text-textPrimary">Ресторан не найден</h1>
                        <p className="mt-3 text-textSecondary">Проверьте ссылку или вернитесь к каталогу.</p>
                        <Link
                            href="/"
                            className="mt-6 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-secondary"
                        >
                            Вернуться к каталогу
                        </Link>
                    </div>
                </main>
            </div>
        );
    }

    const timeSnapshot = getCurrentTimeSnapshot();
    const recommendation = getRestaurantRecommendation(restaurant, timeSnapshot.minutes);
    const bestMomentId = getBestMomentIdForRestaurant(restaurant, timeSnapshot.minutes);
    const bestMoment = smartMoments.find((moment) => moment.id === bestMomentId);
    const primaryVibe = getPrimaryVibe(restaurant);
    const vibeProfile = getRestaurantVibes(restaurant);

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <Link href="/" className="text-sm font-medium text-secondary transition hover:text-primary">
                        ← Назад к каталогу
                    </Link>
                </div>

                <ImageGallery images={restaurant.gallery.length > 0 ? restaurant.gallery : [restaurant.heroImage]} alt={restaurant.name} />

                <section className="grid gap-8 lg:grid-cols-3">
                    <article className="space-y-4 rounded-2xl bg-surface p-6 shadow-surface lg:col-span-2">
                        <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-xl font-semibold text-textPrimary sm:text-3xl">{restaurant.name}</h1>
                                <RatingBadge rating={restaurant.rating} reviewCount={restaurant.reviewCount} />
                                {user ? (
                                    <button
                                        type="button"
                                        onClick={handleToggleFavorite}
                                        disabled={favoriteLoading}
                                        className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-textPrimary transition hover:bg-slate-50 disabled:opacity-60"
                                    >
                                        {isFavorite ? 'В избранном' : 'Добавить в избранное'}
                                    </button>
                                ) : null}
                            </div>
                            <p className="text-textSecondary">{restaurant.cuisine} • {restaurant.priceLevel}</p>
                        </div>
                        <p className="leading-relaxed text-textSecondary">{restaurant.description}</p>

                        <div className="grid gap-3 text-sm text-textSecondary sm:grid-cols-2">
                            <p>
                                <span className="font-medium text-textPrimary">Адрес:</span> {restaurant.address}
                            </p>
                            <p>
                                <span className="font-medium text-textPrimary">Телефон:</span> {restaurant.phone}
                            </p>
                            <p>
                                <span className="font-medium text-textPrimary">Часы работы:</span> {restaurant.workingHours}
                            </p>
                            <p>
                                <span className="font-medium text-textPrimary">Популярность:</span> {restaurant.popularity}/100
                            </p>
                        </div>

                        <div className="rounded-3xl bg-slate-950 p-5 text-white shadow-card">
                            <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
                                <div className="space-y-2">
                                    <p className="text-sm uppercase tracking-[0.2em] text-accent">Почему рекомендовано сейчас</p>
                                    <h2 className="text-xl font-semibold sm:text-2xl">{restaurant.name} подходит под текущий сценарий</h2>
                                    <p className="max-w-2xl text-sm leading-6 text-white/80">{recommendation.reason}</p>
                                </div>
                                <div className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm text-white/80">
                                    Сейчас в Нарыне: {timeLabel}
                                </div>
                            </div>

                            <div className="mt-5 grid gap-3 md:grid-cols-3">
                                <div className="rounded-2xl bg-white/10 p-4">
                                    <p className="text-sm text-white/65">Текущий статус</p>
                                    <p className="mt-2 text-lg font-semibold">
                                        {recommendation.isOpen ? 'Открыто сейчас' : 'Сейчас закрыто'}
                                    </p>
                                </div>
                                <div className="rounded-2xl bg-white/10 p-4">
                                    <p className="text-sm text-white/65">Лучший сценарий</p>
                                    <p className="mt-2 text-lg font-semibold">{bestMoment?.label ?? 'Сейчас'}</p>
                                </div>
                                <div className="rounded-2xl bg-white/10 p-4">
                                    <p className="text-sm text-white/65">Основание</p>
                                    <p className="mt-2 text-lg font-semibold">Рейтинг, график и популярность</p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-surface">
                            <div className="space-y-2">
                                <p className="text-sm uppercase tracking-[0.2em] text-secondary">Профиль атмосферы</p>
                                <h2 className="text-xl font-semibold text-textPrimary sm:text-2xl">{primaryVibe.label}</h2>
                                <p className="max-w-2xl text-sm leading-6 text-textSecondary">{primaryVibe.description}</p>
                            </div>

                            <div className="mt-5 flex flex-wrap gap-2">
                                {vibeProfile.map((vibe) => (
                                    <span
                                        key={vibe.id}
                                        className="rounded-full bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-700"
                                    >
                                        {vibe.label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-slate-200/70 bg-white p-5 shadow-surface">
                            <h2 className="text-xl font-semibold text-textPrimary sm:text-2xl">Оставить отзыв</h2>
                            {!user ? (
                                <p className="mt-3 text-sm text-textSecondary">
                                    Чтобы оставить отзыв, <Link href="/login" className="text-secondary underline">войдите в аккаунт</Link>.
                                </p>
                            ) : (
                                <form onSubmit={handleSubmitReview} className="mt-4 space-y-3">
                                    <label className="block text-sm text-textSecondary">
                                        Оценка
                                        <select
                                            value={reviewRating}
                                            onChange={(event) => setReviewRating(Number(event.target.value))}
                                            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none ring-secondary transition focus:ring-2"
                                        >
                                            {[5, 4, 3, 2, 1].map((value) => (
                                                <option key={value} value={value}>{value}</option>
                                            ))}
                                        </select>
                                    </label>
                                    <label className="block text-sm text-textSecondary">
                                        Комментарий
                                        <textarea
                                            value={reviewText}
                                            onChange={(event) => setReviewText(event.target.value)}
                                            minLength={5}
                                            required
                                            rows={4}
                                            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 outline-none ring-secondary transition focus:ring-2"
                                        />
                                    </label>
                                    <button
                                        type="submit"
                                        disabled={reviewSubmitting}
                                        className="h-10 rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-secondary disabled:opacity-60"
                                    >
                                        {reviewSubmitting ? 'Отправка...' : 'Отправить отзыв'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </article>

                    <aside className="space-y-4 rounded-2xl bg-surface p-6 shadow-surface">
                        <h2 className="text-xl font-semibold text-textPrimary">Отзывы</h2>
                        <div className="space-y-4">
                            {restaurant.reviews.map((review) => (
                                <article key={review.id} className="rounded-xl bg-background p-4">
                                    <div className="mb-2 flex items-center justify-between">
                                        <p className="font-medium text-textPrimary">{review.author}</p>
                                        <span className="text-sm text-accent">★ {review.rating.toFixed(1)}</span>
                                    </div>
                                    <p className="text-sm text-textSecondary">{review.text}</p>
                                    <p className="mt-2 text-xs text-textSecondary">{review.date}</p>
                                </article>
                            ))}
                        </div>
                    </aside>
                </section>

                <section className="space-y-4">
                    <h2 className="text-xl font-semibold text-textPrimary sm:text-2xl">Расположение на карте</h2>
                    <RestaurantMap restaurant={restaurant} />
                </section>
            </main>
        </div>
    );
}
