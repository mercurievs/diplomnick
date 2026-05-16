import { cuisineOptions, priceOptions, ratingOptions } from '@/lib/utils';
import { RestaurantFilters } from '@/types/restaurant';

interface FiltersBarProps {
    filters: RestaurantFilters;
    onFiltersChange: (next: RestaurantFilters) => void;
    hasUserLocation: boolean;
    locationLoading: boolean;
    onRequestUserLocation: () => void;
}

export function FiltersBar({
    filters,
    onFiltersChange,
    hasUserLocation,
    locationLoading,
    onRequestUserLocation,
}: FiltersBarProps) {
    return (
        <div className="glass-surface grid gap-3 rounded-2xl p-4 shadow-surface sm:grid-cols-2 lg:grid-cols-5 animate-scaleIn">
            <label className="space-y-1 text-sm">
                <span className="font-medium text-textSecondary">Кухня</span>
                <select
                    value={filters.cuisine}
                    onChange={(event) => onFiltersChange({ ...filters, cuisine: event.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200/80 bg-white px-3 text-textPrimary outline-none ring-secondary transition focus:border-secondary/40 focus:ring-2"
                >
                    {cuisineOptions.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </label>

            <label className="space-y-1 text-sm">
                <span className="font-medium text-textSecondary">Рейтинг</span>
                <select
                    value={filters.minRating}
                    onChange={(event) => onFiltersChange({ ...filters, minRating: Number(event.target.value) })}
                    className="h-11 w-full rounded-xl border border-slate-200/80 bg-white px-3 text-textPrimary outline-none ring-secondary transition focus:border-secondary/40 focus:ring-2"
                >
                    {ratingOptions.map((option) => (
                        <option key={option} value={option}>
                            {option === 0 ? 'Любой' : `${option}+`}
                        </option>
                    ))}
                </select>
            </label>

            <label className="space-y-1 text-sm">
                <span className="font-medium text-textSecondary">Сортировка</span>
                <select
                    value={filters.sortBy}
                    onChange={(event) =>
                        onFiltersChange({ ...filters, sortBy: event.target.value as RestaurantFilters['sortBy'] })
                    }
                    className="h-11 w-full rounded-xl border border-slate-200/80 bg-white px-3 text-textPrimary outline-none ring-secondary transition focus:border-secondary/40 focus:ring-2"
                >
                    <option value="popularity">По популярности</option>
                    <option value="rating">По рейтингу</option>
                    <option value="distance" disabled={!hasUserLocation}>По расстоянию</option>
                </select>
            </label>

            <label className="space-y-1 text-sm">
                <span className="font-medium text-textSecondary">Цена</span>
                <select
                    value={filters.priceLevel}
                    onChange={(event) =>
                        onFiltersChange({
                            ...filters,
                            priceLevel: event.target.value as RestaurantFilters['priceLevel']
                        })
                    }
                    className="h-11 w-full rounded-xl border border-slate-200/80 bg-white px-3 text-textPrimary outline-none ring-secondary transition focus:border-secondary/40 focus:ring-2"
                >
                    {priceOptions.map((option) => (
                        <option key={option} value={option}>
                            {option === 'all' ? 'Любая' : option}
                        </option>
                    ))}
                </select>
            </label>

            <div className="flex flex-wrap items-end gap-2 text-sm lg:col-span-5">
                <button
                    type="button"
                    onClick={() => onFiltersChange({ ...filters, openNow: !filters.openNow })}
                    className={[
                        'inline-flex h-11 items-center rounded-xl px-4 font-medium transition duration-300',
                        filters.openNow
                            ? 'bg-emerald-600 text-white shadow-card'
                            : 'border border-slate-200/80 bg-white text-textSecondary hover:bg-slate-50'
                    ].join(' ')}
                >
                    {filters.openNow ? 'Только открытые сейчас' : 'Показать только открытые сейчас'}
                </button>
                <button
                    type="button"
                    onClick={onRequestUserLocation}
                    disabled={locationLoading}
                    className="inline-flex h-11 items-center rounded-xl border border-sky-200 bg-sky-50 px-4 font-medium text-sky-700 transition duration-300 hover:bg-sky-100 disabled:opacity-60"
                >
                    {locationLoading ? 'Определяем геопозицию...' : hasUserLocation ? 'Геопозиция активна' : 'Найти рядом со мной'}
                </button>
                {hasUserLocation ? (
                    <button
                        type="button"
                        onClick={() => onFiltersChange({ ...filters, nearbyOnly: !filters.nearbyOnly })}
                        className={[
                            'inline-flex h-11 items-center rounded-xl px-4 font-medium transition duration-300',
                            filters.nearbyOnly
                                ? 'bg-sky-600 text-white shadow-card'
                                : 'border border-slate-200/80 bg-white text-textSecondary hover:bg-slate-50'
                        ].join(' ')}
                    >
                        {filters.nearbyOnly ? `В радиусе ${filters.maxDistanceKm} км` : 'Только рядом'}
                    </button>
                ) : null}
            </div>
        </div>
    );
}
