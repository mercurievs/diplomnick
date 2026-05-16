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

        const matchesOpenNow = !filters.openNow || isRestaurantOpenNow(restaurant.workingHours);

        return matchesQuery && matchesCuisine && matchesRating && matchesPrice && matchesOpenNow;
    });

    return filtered.sort((a, b) => {
        if (filters.sortBy === 'rating') {
            return b.rating - a.rating;
        }

        return b.popularity - a.popularity;
    });
}

function isRestaurantOpenNow(workingHours: string): boolean {
    const formatter = new Intl.DateTimeFormat('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Bishkek'
    });
    const parts = formatter.formatToParts(new Date());
    const hours = Number(parts.find((part) => part.type === 'hour')?.value ?? '12');
    const minutes = Number(parts.find((part) => part.type === 'minute')?.value ?? '0');
    const currentMinutes = hours * 60 + minutes;

    const [openRaw, closeRaw] = workingHours.split('—').map((part) => part.trim());
    const [openHours, openMinutes] = openRaw.split(':').map(Number);
    const [closeHours, closeMinutes] = closeRaw.split(':').map(Number);
    const openTotal = openHours * 60 + openMinutes;
    const closeTotal = closeHours * 60 + closeMinutes;

    if (closeTotal >= openTotal) {
        return currentMinutes >= openTotal && currentMinutes <= closeTotal;
    }

    return currentMinutes >= openTotal || currentMinutes <= closeTotal;
}
