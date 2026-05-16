"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CuratedCollectionsSection } from '@/components/home/CuratedCollectionsSection';
import { SmartMomentsSection } from '@/components/home/SmartMomentsSection';
import { Header } from '@/components/layout/Header';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { fetchRestaurants } from '@/lib/api';
import { CuratedCollectionId, getCollectionFilters } from '@/lib/collections';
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

export default function DiscoverPage() {
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let active = true;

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

    function handleApplyMoment() {
        window.location.href = '/catalog';
    }

    function handleApplyCollection(collectionId: CuratedCollectionId) {
        const filters = getCollectionFilters(collectionId);
        const params = new URLSearchParams();

        params.set('cuisine', filters.cuisine);
        params.set('minRating', String(filters.minRating));
        params.set('sortBy', filters.sortBy);
        params.set('priceLevel', filters.priceLevel);
        params.set('openNow', String(filters.openNow));

        window.location.href = `/catalog?${params.toString()}`;
    }

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
                <section className="space-y-4">
                    <SectionTitle
                        title="Умные подборки"
                        subtitle="Раздел с персональными сценариями выбора: по времени дня и по жизненным ситуациям."
                    />
                    <div className="glass-surface rounded-2xl p-5 text-sm text-textSecondary shadow-surface">
                        Выберите сценарий и перейдите в каталог, где фильтры применятся автоматически.
                        <Link href="/catalog" className="ml-2 font-semibold text-secondary hover:text-primary">
                            Открыть каталог
                        </Link>
                    </div>
                </section>

                <SmartMomentsSection
                    restaurants={restaurants}
                    isLoading={isLoading}
                    onApplyMoment={handleApplyMoment}
                />

                <CuratedCollectionsSection
                    restaurants={restaurants}
                    isLoading={isLoading}
                    onApplyCollection={handleApplyCollection}
                />
            </main>
        </div>
    );
}
