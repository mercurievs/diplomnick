import { cuisineOptions, priceOptions, ratingOptions } from '@/lib/utils';
import { RestaurantFilters } from '@/types/restaurant';

interface FiltersBarProps {
    filters: RestaurantFilters;
    onFiltersChange: (next: RestaurantFilters) => void;
}

export function FiltersBar({ filters, onFiltersChange }: FiltersBarProps) {
    return (
        <div className="glass-surface grid gap-3 rounded-2xl p-4 shadow-surface sm:grid-cols-2 lg:grid-cols-4 animate-scaleIn">
            <label className="space-y-1 text-sm">
                <span className="font-medium text-textSecondary">Кухня</span>
                <select
                    value={filters.cuisine}
                    onChange={(event) => onFiltersChange({ ...filters, cuisine: event.target.value })}
                    className="h-11 w-full rounded-xl border border-slate-200/80 bg-white/95 px-3 text-textPrimary outline-none ring-secondary transition focus:border-secondary/40 focus:ring-2"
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
                    className="h-11 w-full rounded-xl border border-slate-200/80 bg-white/95 px-3 text-textPrimary outline-none ring-secondary transition focus:border-secondary/40 focus:ring-2"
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
                    className="h-11 w-full rounded-xl border border-slate-200/80 bg-white/95 px-3 text-textPrimary outline-none ring-secondary transition focus:border-secondary/40 focus:ring-2"
                >
                    <option value="popularity">По популярности</option>
                    <option value="rating">По рейтингу</option>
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
                    className="h-11 w-full rounded-xl border border-slate-200/80 bg-white/95 px-3 text-textPrimary outline-none ring-secondary transition focus:border-secondary/40 focus:ring-2"
                >
                    {priceOptions.map((option) => (
                        <option key={option} value={option}>
                            {option === 'all' ? 'Любая' : option}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    );
}
