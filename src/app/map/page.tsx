"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { MapSection } from '@/components/map/MapSection';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Skeleton } from '@/components/ui/Skeleton';
import { fetchRestaurants, trackAnalyticsEvent } from '@/lib/api';
import { Restaurant, RestaurantFilters } from '@/types/restaurant';

const defaultFilters: RestaurantFilters = {
    cuisine: 'Все',
    minRating: 0,
    sortBy: 'popularity',
    priceLevel: 'all',
    openNow: false,
    nearbyOnly: false,
    maxDistanceKm: 3
};

export default function MapPage() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let active = true;

        trackAnalyticsEvent('open_map').catch(() => undefined);

        async function loadRestaurants() {
            setIsLoading(true);
            try {
                const payload = await fetchRestaurants('', defaultFilters);
                if (!active) {
                    return;
                }
                setRestaurants(payload.data);
            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        }

        loadRestaurants();

        return () => {
            active = false;
        };
    }, []);

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <section className="space-y-4">
                    <SectionTitle
                        title="Карта заведений"
                        subtitle="Полноценная страница карты для исследования локаций и быстрого перехода к деталям ресторана."
                    />
                    <div className="glass-surface rounded-2xl p-5 text-sm text-textSecondary shadow-surface">
                        Всего заведений на карте: <span className="font-semibold text-textPrimary">{restaurants.length}</span>
                    </div>
                </section>

                {isLoading ? (
                    <Skeleton className="h-[420px] w-full" />
                ) : (
                    <MapSection restaurants={restaurants} title="Все заведения Нарына на карте" />
                )}

                <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {restaurants.slice(0, 9).map((restaurant) => (
                        <Link
                            key={restaurant.id}
                            href={`/restaurant/${restaurant.slug}`}
                            className="glass-surface rounded-xl px-4 py-3 text-sm text-textSecondary shadow-surface transition hover:-translate-y-0.5 hover:text-textPrimary"
                        >
                            {restaurant.name} · {restaurant.cuisine}
                        </Link>
                    ))}
                </section>
            </main>
        </div>
    );
}
