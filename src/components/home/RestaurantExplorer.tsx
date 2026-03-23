"use client";

import { useEffect, useState } from 'react';
import { RestaurantFilters } from '@/types/restaurant';
import { HeroSection } from '@/components/home/HeroSection';
import { FiltersBar } from '@/components/home/FiltersBar';
import { RestaurantCard } from '@/components/home/RestaurantCard';
import { MapSection } from '@/components/map/MapSection';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { fetchRestaurants } from '@/lib/api';
import { Restaurant } from '@/types/restaurant';
import { Skeleton } from '@/components/ui/Skeleton';

const initialFilters: RestaurantFilters = {
    cuisine: 'Все',
    minRating: 0,
    sortBy: 'popularity',
    priceLevel: 'all'
};

export function RestaurantExplorer() {
    const [query, setQuery] = useState('');
    const [filters, setFilters] = useState<RestaurantFilters>(initialFilters);
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [total, setTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        async function loadRestaurants() {
            setIsLoading(true);
            setError(null);
            try {
                const payload = await fetchRestaurants(query, filters);
                if (!active) {
                    return;
                }
                setRestaurants(payload.data);
                setTotal(payload.total);
            } catch {
                if (!active) {
                    return;
                }
                setError('Не удалось загрузить данные с сервера. Проверьте backend API.');
                setRestaurants([]);
                setTotal(0);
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
    }, [query, filters]);

    return (
        <>
            <HeroSection query={query} onQueryChange={setQuery} />

            <main className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
                <section id="catalog" className="space-y-6">
                    <SectionTitle
                        title="Каталог заведений"
                        subtitle="Динамический поиск и фильтрация без перезагрузки страницы. Найдите идеальное место по кухне, рейтингу, популярности и цене."
                    />

                    <FiltersBar filters={filters} onFiltersChange={setFilters} />

                    <div className="glass-surface flex items-center justify-between rounded-xl px-4 py-3 text-sm text-textSecondary">
                        <p>
                            Найдено заведений: <span className="font-medium text-textPrimary">{total}</span>
                        </p>
                    </div>

                    {isLoading ? (
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <Skeleton key={index.toString()} className="h-80 w-full" />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="rounded-2xl bg-surface p-8 text-center text-red-600 shadow-surface">{error}</div>
                    ) : restaurants.length === 0 ? (
                        <div className="rounded-2xl bg-surface p-8 text-center text-textSecondary shadow-surface">
                            По вашему запросу ничего не найдено. Попробуйте изменить фильтры или поисковую фразу.
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {restaurants.map((restaurant, index) => (
                                <div key={restaurant.id} style={{ animationDelay: `${index * 60}ms` }} className="animate-fadeInUp">
                                    <RestaurantCard restaurant={restaurant} />
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <MapSection restaurants={restaurants} />

                <section id="about" className="glass-surface rounded-2xl p-8 shadow-surface">
                    <h3 className="text-2xl font-semibold text-textPrimary">О платформе</h3>
                    <p className="mt-3 text-textSecondary">
                        Платформа создана как современный digital-каталог для жителей и гостей Нарына: с быстрым поиском,
                        качественной визуальной подачей и интерактивной картой.
                    </p>
                </section>
            </main>
        </>
    );
}
