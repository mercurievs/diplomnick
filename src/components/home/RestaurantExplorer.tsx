"use client";

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CuratedCollectionsSection } from '@/components/home/CuratedCollectionsSection';
import { SmartMomentsSection } from '@/components/home/SmartMomentsSection';
import { CuratedCollectionId, getCollectionFilters } from '@/lib/collections';
import { SmartMomentId } from '@/lib/recommendations';
import { RestaurantFilters } from '@/types/restaurant';
import { HeroSection } from '@/components/home/HeroSection';
import { FiltersBar } from '@/components/home/FiltersBar';
import { RestaurantCard } from '@/components/home/RestaurantCard';
import { MapSection } from '@/components/map/MapSection';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { fetchFavorites, fetchMyAnalyticsEvents, fetchRestaurants, trackAnalyticsEvent } from '@/lib/api';
import { Restaurant } from '@/types/restaurant';
import { Skeleton } from '@/components/ui/Skeleton';
import { useAuth } from '@/context/AuthContext';

const initialFilters: RestaurantFilters = {
    cuisine: 'Все',
    minRating: 0,
    sortBy: 'popularity',
    priceLevel: 'all',
    openNow: false,
    nearbyOnly: false,
    maxDistanceKm: 3,
};

export function RestaurantExplorer() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user } = useAuth();
    const [query, setQuery] = useState('');
    const [filters, setFilters] = useState<RestaurantFilters>(initialFilters);
    const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
    const [personalizedRestaurants, setPersonalizedRestaurants] = useState<Restaurant[]>([]);
    const [compareRestaurants, setCompareRestaurants] = useState<Restaurant[]>([]);
    const [total, setTotal] = useState(0);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [nextPage, setNextPage] = useState<number | null>(null);
    const [previousPage, setPreviousPage] = useState<number | null>(null);
    const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
    const [locationLoading, setLocationLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }

        const rawCompare = window.localStorage.getItem('naryn_eats_compare_restaurants');
        if (!rawCompare) {
            return;
        }

        try {
            const parsed = JSON.parse(rawCompare) as Restaurant[];
            if (Array.isArray(parsed)) {
                setCompareRestaurants(parsed.slice(0, 3));
            }
        } catch {
            window.localStorage.removeItem('naryn_eats_compare_restaurants');
        }
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }

        window.localStorage.setItem('naryn_eats_compare_restaurants', JSON.stringify(compareRestaurants));
    }, [compareRestaurants]);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }
        const rawLocation = window.localStorage.getItem('naryn_eats_user_location');
        if (!rawLocation) {
            return;
        }
        try {
            const parsed = JSON.parse(rawLocation) as { lat: number; lng: number };
            if (Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng)) {
                setUserLocation(parsed);
            }
        } catch {
            window.localStorage.removeItem('naryn_eats_user_location');
        }
    }, []);

    useEffect(() => {
        let active = true;

        async function loadRestaurants() {
            setIsLoading(true);
            setError(null);
            try {
                const payload = await fetchRestaurants(query, filters, page);
                if (!active) {
                    return;
                }
                setRestaurants(payload.data);
                setTotal(payload.total);
                setTotalPages(payload.totalPages);
                setNextPage(payload.nextPage);
                setPreviousPage(payload.previousPage);
            } catch {
                if (!active) {
                    return;
                }
                setError('Не удалось загрузить данные с сервера. Проверьте backend API.');
                setRestaurants([]);
                setTotal(0);
                setTotalPages(1);
                setNextPage(null);
                setPreviousPage(null);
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
    }, [query, filters, page]);

    useEffect(() => {
        if (!query.trim()) {
            return;
        }

        trackAnalyticsEvent('search', {
            payload: {
                query: query.trim(),
            },
        }).catch(() => undefined);
    }, [query]);

    useEffect(() => {
        trackAnalyticsEvent('apply_filters', {
            payload: {
                cuisine: filters.cuisine,
                minRating: filters.minRating,
                sortBy: filters.sortBy,
                priceLevel: filters.priceLevel,
                openNow: filters.openNow,
                nearbyOnly: filters.nearbyOnly,
            },
        }).catch(() => undefined);
    }, [filters]);

    useEffect(() => {
        let active = true;

        if (!user || restaurants.length === 0) {
            setPersonalizedRestaurants([]);
            return;
        }

        async function loadPersonalized() {
            const [favorites, events] = await Promise.all([fetchFavorites(), fetchMyAnalyticsEvents()]);
            if (!active) {
                return;
            }

            const favoriteSlugs = new Set(favorites.map((item) => item.restaurant_slug));
            const viewedSlugs = new Set(
                events
                    .filter((event) => event.event_type === 'open_restaurant')
                    .map((event) => event.restaurant_slug)
                    .filter(Boolean)
            );
            const viewedCuisineHints = new Set(
                events
                    .map((event) => event.payload?.cuisine)
                    .filter((value): value is string => typeof value === 'string')
            );

            const ranked = [...restaurants]
                .map((restaurant) => {
                    let score = restaurant.rating * 4 + restaurant.popularity * 0.08;
                    if (favoriteSlugs.has(restaurant.slug)) {
                        score += 40;
                    }
                    if (viewedSlugs.has(restaurant.slug)) {
                        score += 24;
                    }
                    if (viewedCuisineHints.has(restaurant.cuisine)) {
                        score += 12;
                    }
                    return { restaurant, score };
                })
                .sort((left, right) => right.score - left.score)
                .slice(0, 3)
                .map((item) => item.restaurant);

            setPersonalizedRestaurants(ranked);
        }

        loadPersonalized().catch(() => {
            if (active) {
                setPersonalizedRestaurants([]);
            }
        });

        return () => {
            active = false;
        };
    }, [user, restaurants]);

    useEffect(() => {
        setPage(1);
    }, [query, filters]);

    useEffect(() => {
        const cuisine = searchParams.get('cuisine');
        const minRating = searchParams.get('minRating');
        const sortBy = searchParams.get('sortBy');
        const priceLevel = searchParams.get('priceLevel');
        const openNow = searchParams.get('openNow');
        const nearbyOnly = searchParams.get('nearbyOnly');
        const maxDistanceKm = searchParams.get('maxDistanceKm');
        const nextQuery = searchParams.get('query');

        const hasQueryFilters = cuisine || minRating || sortBy || priceLevel || openNow || nearbyOnly || maxDistanceKm || nextQuery;
        if (!hasQueryFilters) {
            return;
        }

        setQuery(nextQuery ?? '');
        setFilters((prev) => ({
            cuisine: cuisine ?? prev.cuisine,
            minRating: minRating ? Number(minRating) : prev.minRating,
            sortBy: sortBy === 'rating' || sortBy === 'popularity' || sortBy === 'distance' ? sortBy : prev.sortBy,
            priceLevel: priceLevel === '$' || priceLevel === '$$' || priceLevel === '$$$' || priceLevel === 'all' ? priceLevel : prev.priceLevel,
            openNow: openNow === 'true' ? true : openNow === 'false' ? false : prev.openNow,
            nearbyOnly: nearbyOnly === 'true' ? true : nearbyOnly === 'false' ? false : prev.nearbyOnly,
            maxDistanceKm: maxDistanceKm ? Number(maxDistanceKm) : prev.maxDistanceKm,
        }));
    }, [searchParams]);

    async function handleRequestUserLocation() {
        if (typeof window === 'undefined' || !navigator.geolocation) {
            setError('Ваш браузер не поддерживает геопозицию.');
            return;
        }

        setLocationLoading(true);
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const location = {
                    lat: Number(position.coords.latitude.toFixed(6)),
                    lng: Number(position.coords.longitude.toFixed(6)),
                };
                setUserLocation(location);
                window.localStorage.setItem('naryn_eats_user_location', JSON.stringify(location));
                setFilters((prev) => ({ ...prev, sortBy: 'distance' }));
                setError(null);
                setLocationLoading(false);
                trackAnalyticsEvent('geo_search', { payload: location }).catch(() => undefined);
            },
            () => {
                setLocationLoading(false);
                setError('Не удалось получить геопозицию. Разрешите доступ к геолокации в браузере.');
            },
            { enableHighAccuracy: true, timeout: 10000 }
        );
    }

    function handleToggleCompare(restaurant: Restaurant) {
        setCompareRestaurants((prev) => {
            const exists = prev.some((item) => item.id === restaurant.id);
            if (exists) {
                return prev.filter((item) => item.id !== restaurant.id);
            }
            if (prev.length >= 3) {
                return prev;
            }
            const next = [...prev, restaurant];
            if (next.length >= 2) {
                trackAnalyticsEvent('compare_restaurants', {
                    payload: {
                        restaurants: next.map((item) => item.slug),
                    },
                }).catch(() => undefined);
            }
            return next;
        });
    }

    function handleApplyMoment(momentId: SmartMomentId) {
        setQuery('');

        if (momentId === 'breakfast') {
            setFilters({
                cuisine: 'Все',
                minRating: 4,
                sortBy: 'rating',
                priceLevel: 'all',
                openNow: true,
                nearbyOnly: false,
                maxDistanceKm: 3,
            });
            return;
        }

        if (momentId === 'quick-lunch') {
            setFilters({
                cuisine: 'Все',
                minRating: 4,
                sortBy: 'popularity',
                priceLevel: '$$',
                openNow: true,
                nearbyOnly: false,
                maxDistanceKm: 3,
            });
            return;
        }

        if (momentId === 'evening') {
            setFilters({
                cuisine: 'Все',
                minRating: 4.5,
                sortBy: 'rating',
                priceLevel: 'all',
                openNow: true,
                nearbyOnly: false,
                maxDistanceKm: 3,
            });
            return;
        }

        setFilters({
            cuisine: 'Все',
            minRating: 4,
            sortBy: 'rating',
            priceLevel: 'all',
            openNow: true,
            nearbyOnly: false,
            maxDistanceKm: 3,
        });
    }

    function handleApplyCollection(collectionId: CuratedCollectionId) {
        setQuery('');
        setFilters(getCollectionFilters(collectionId));
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    return (
        <>
            <HeroSection query={query} onQueryChange={setQuery} />

            <main className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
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

                <section id="catalog" className="space-y-6">
                    <SectionTitle
                        title="Каталог заведений"
                        subtitle="Динамический поиск и фильтрация без перезагрузки страницы. Найдите идеальное место по кухне, рейтингу, популярности и цене."
                    />

                    <FiltersBar
                        filters={filters}
                        onFiltersChange={setFilters}
                        hasUserLocation={Boolean(userLocation)}
                        locationLoading={locationLoading}
                        onRequestUserLocation={handleRequestUserLocation}
                    />

                    <div className="glass-surface flex items-center justify-between rounded-xl px-4 py-3 text-sm text-textSecondary">
                        <p>
                            Найдено заведений: <span className="font-medium text-textPrimary">{total}</span>
                        </p>
                        {filters.openNow ? (
                            <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-700">
                                Только открытые сейчас
                            </span>
                        ) : null}
                    </div>

                    {user && personalizedRestaurants.length > 0 ? (
                        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
                            <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">Персонально для вас</p>
                            <div className="mt-3 grid gap-3 sm:grid-cols-3">
                                {personalizedRestaurants.map((restaurant) => (
                                    <div key={`personalized-${restaurant.id}`} className="rounded-xl bg-white p-3 shadow-surface">
                                        <p className="text-sm font-semibold text-textPrimary">{restaurant.name}</p>
                                        <p className="mt-1 text-xs text-textSecondary">{restaurant.cuisine} · рейтинг {restaurant.rating.toFixed(1)}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : null}

                    {compareRestaurants.length > 0 ? (
                        <div id="compare-table" className="rounded-2xl border border-slate-200 bg-white p-4 shadow-surface">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <p className="text-sm font-semibold text-textPrimary">
                                    Сравнение заведений ({compareRestaurants.length}/3)
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setCompareRestaurants([])}
                                    className="text-sm font-medium text-rose-600 transition hover:text-rose-700"
                                >
                                    Очистить
                                </button>
                            </div>
                            <div className="mt-3 overflow-x-auto">
                                <table className="min-w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-slate-100 text-left text-textSecondary">
                                            <th className="py-2 pr-4">Заведение</th>
                                            <th className="py-2 pr-4">Кухня</th>
                                            <th className="py-2 pr-4">
                                                <span className="inline-flex items-center gap-1">
                                                    <span className="metric-dot metric-dot-rating" />
                                                    Рейтинг
                                                </span>
                                            </th>
                                            <th className="py-2 pr-4">
                                                <span className="inline-flex items-center gap-1">
                                                    <span className="metric-dot metric-dot-price" />
                                                    Цена
                                                </span>
                                            </th>
                                            <th className="py-2 pr-4">
                                                <span className="inline-flex items-center gap-1">
                                                    <span className="metric-dot metric-dot-distance" />
                                                    Расстояние
                                                </span>
                                            </th>
                                            <th className="py-2 pr-4">
                                                <span className="inline-flex items-center gap-1">
                                                    <span className="metric-dot metric-dot-time" />
                                                    Время
                                                </span>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {compareRestaurants.map((restaurant) => (
                                            <tr key={`compare-${restaurant.id}`} className="border-b border-slate-100 transition-all duration-300 hover:bg-slate-50/70">
                                                <td className="py-2 pr-4 font-medium text-textPrimary">{restaurant.name}</td>
                                                <td className="py-2 pr-4 text-textSecondary">{restaurant.cuisine}</td>
                                                <td className="py-2 pr-4 text-textSecondary">{restaurant.rating.toFixed(1)}</td>
                                                <td className="py-2 pr-4 text-textSecondary">{restaurant.priceLevel}</td>
                                                <td className="py-2 pr-4 text-textSecondary">
                                                    {typeof restaurant.distanceKm === 'number' ? `${restaurant.distanceKm.toFixed(1)} км` : '—'}
                                                </td>
                                                <td className="py-2 pr-4 text-textSecondary">{restaurant.workingHours}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    ) : null}

                    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm">
                        <p className="text-textSecondary">Страница {page} из {totalPages}</p>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => previousPage && setPage(previousPage)}
                                disabled={!previousPage || isLoading}
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-textPrimary transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Назад
                            </button>
                            <button
                                type="button"
                                onClick={() => nextPage && setPage(nextPage)}
                                disabled={!nextPage || isLoading}
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-textPrimary transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Далее
                            </button>
                        </div>
                    </div>

                    {isLoading ? (
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, index) => (
                                <Skeleton key={index.toString()} className="h-80 w-full" />
                            ))}
                        </div>
                    ) : error ? (
                        <div className="empty-state-panel rounded-3xl p-8 text-center shadow-surface">
                            <p className="text-base font-semibold text-rose-700">Не удалось загрузить данные</p>
                            <p className="mt-2 text-sm text-textSecondary">{error}</p>
                            <button
                                type="button"
                                onClick={() => setPage(1)}
                                className="mt-5 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-secondary"
                            >
                                Попробовать снова
                            </button>
                        </div>
                    ) : restaurants.length === 0 ? (
                        <div className="empty-state-panel rounded-3xl p-8 text-center shadow-surface">
                            <p className="text-base font-semibold text-textPrimary">Ничего не найдено по текущим параметрам</p>
                            <p className="mt-2 text-sm text-textSecondary">
                                Попробуйте увеличить радиус поиска, выключить фильтр Только рядом или упростить запрос.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setQuery('');
                                    setFilters(initialFilters);
                                }}
                                className="mt-5 inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-textPrimary transition hover:bg-slate-50"
                            >
                                Сбросить фильтры
                            </button>
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {restaurants.map((restaurant, index) => (
                                <div key={restaurant.id} style={{ animationDelay: `${index * 60}ms` }} className="animate-fadeInUp">
                                    <RestaurantCard
                                        restaurant={restaurant}
                                        isInCompare={compareRestaurants.some((item) => item.id === restaurant.id)}
                                        compareDisabled={compareRestaurants.length >= 3}
                                        onToggleCompare={handleToggleCompare}
                                    />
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

            {compareRestaurants.length > 0 ? (
                <div className="compare-sticky float-in fixed inset-x-3 bottom-4 z-40 rounded-2xl px-4 py-3 text-white shadow-card sm:inset-x-auto sm:right-6 sm:w-[540px]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <p className="text-xs uppercase tracking-[0.2em] text-white/65">Сравнение</p>
                            <p className="text-sm font-semibold">
                                Выбрано заведений: {compareRestaurants.length}/3
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => router.push('/compare')}
                                className="inline-flex h-9 items-center rounded-xl bg-amber-400 px-3 text-sm font-semibold text-slate-900 transition hover:bg-amber-300"
                            >
                                Полный экран
                            </button>
                            <button
                                type="button"
                                onClick={() => setCompareRestaurants([])}
                                className="inline-flex h-9 items-center rounded-xl border border-white/20 px-3 text-sm font-medium transition hover:bg-white/10"
                            >
                                Очистить
                            </button>
                        </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {compareRestaurants.map((restaurant) => (
                            <span key={`compare-pill-${restaurant.id}`} className="compare-chip rounded-full bg-white/12 px-3 py-1 text-xs">
                                {restaurant.name}
                            </span>
                        ))}
                    </div>
                </div>
            ) : null}
        </>
    );
}
