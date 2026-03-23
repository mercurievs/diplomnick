"use client";

import Image from 'next/image';
import Link from 'next/link';
import { use, useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { RatingBadge } from '@/components/ui/RatingBadge';
import { RestaurantMap } from '@/components/map/RestaurantMap';
import { fetchRestaurantById } from '@/lib/api';
import { Restaurant } from '@/types/restaurant';
import { Skeleton } from '@/components/ui/Skeleton';

interface RestaurantPageProps {
    params: Promise<{ slug: string }>;
}

export default function RestaurantPage({ params }: RestaurantPageProps) {
    const { slug } = use(params);
    const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
    const [loading, setLoading] = useState(true);
    const [notFound, setNotFound] = useState(false);

    useEffect(() => {
        let active = true;

        async function loadRestaurant() {
            try {
                const payload = await fetchRestaurantById(slug);
                if (!active) {
                    return;
                }
                setRestaurant(payload);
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

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between">
                    <Link href="/" className="text-sm font-medium text-secondary transition hover:text-primary">
                        ← Назад к каталогу
                    </Link>
                </div>

                <section className="grid gap-4 md:grid-cols-3">
                    <div className="relative h-72 overflow-hidden rounded-2xl md:col-span-2 md:h-[420px]">
                        <Image
                            src={restaurant.heroImage}
                            alt={restaurant.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 66vw"
                            priority
                        />
                    </div>
                    <div className="grid gap-4">
                        {restaurant.gallery.slice(0, 2).map((image, index) => (
                            <div key={image + index.toString()} className="relative h-40 overflow-hidden rounded-2xl md:h-[202px]">
                                <Image
                                    src={image}
                                    alt={`${restaurant.name} gallery ${index + 1}`}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="grid gap-8 lg:grid-cols-3">
                    <article className="space-y-4 rounded-2xl bg-surface p-6 shadow-surface lg:col-span-2">
                        <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-3">
                                <h1 className="text-3xl font-semibold text-textPrimary">{restaurant.name}</h1>
                                <RatingBadge rating={restaurant.rating} reviewCount={restaurant.reviewCount} />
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
                    <h2 className="text-2xl font-semibold text-textPrimary">Расположение на карте</h2>
                    <RestaurantMap restaurant={restaurant} />
                </section>
            </main>
        </div>
    );
}
