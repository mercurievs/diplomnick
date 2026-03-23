import { Restaurant, RestaurantFilters } from '@/types/restaurant';

export const cuisineOptions = [
    'Все',
    'Европейская',
    'Кыргызская',
    'Японская',
    'Фьюжн',
    'Итальянская',
    'Восточная'
];

export const ratingOptions = [0, 4, 4.5, 4.7];

export const priceOptions = ['all', '$', '$$', '$$$'] as const;

export function formatRating(rating: number): string {
    return rating.toFixed(1);
}

export function filterAndSortRestaurants(
    source: Restaurant[],
    query: string,
    filters: RestaurantFilters
): Restaurant[] {
    const normalizedQuery = query.trim().toLowerCase();

    const filtered = source.filter((restaurant) => {
        const matchesQuery =
            normalizedQuery.length === 0 ||
            restaurant.name.toLowerCase().includes(normalizedQuery) ||
            restaurant.cuisine.toLowerCase().includes(normalizedQuery) ||
            restaurant.address.toLowerCase().includes(normalizedQuery);

        const matchesCuisine =
            filters.cuisine === 'Все' || restaurant.cuisine === filters.cuisine;

        const matchesRating = restaurant.rating >= filters.minRating;

        const matchesPrice =
            filters.priceLevel === 'all' || restaurant.priceLevel === filters.priceLevel;

        return matchesQuery && matchesCuisine && matchesRating && matchesPrice;
    });

    return filtered.sort((a, b) => {
        if (filters.sortBy === 'rating') {
            return b.rating - a.rating;
        }

        return b.popularity - a.popularity;
    });
}
