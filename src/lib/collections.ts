import { Restaurant, RestaurantFilters } from '@/types/restaurant';

export type CuratedCollectionId = 'tourist' | 'family' | 'budget';

export interface CuratedCollectionDefinition {
    id: CuratedCollectionId;
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
}

export interface CuratedCollectionResult {
    collection: CuratedCollectionDefinition;
    restaurant: Restaurant;
    reason: string;
}

const curatedCollections: CuratedCollectionDefinition[] = [
    {
        id: 'tourist',
        eyebrow: 'Для гостей города',
        title: 'Где начать знакомство с Нарыном',
        description: 'Подборка самых выразительных и популярных заведений, которые хорошо показывают город через кухню и атмосферу.',
        cta: 'Открыть для туриста'
    },
    {
        id: 'family',
        eyebrow: 'Для семьи',
        title: 'Куда пойти всей семьей',
        description: 'Более спокойные и универсальные места с устойчивым рейтингом, понятным меню и комфортным чеком.',
        cta: 'Открыть семейный сценарий'
    },
    {
        id: 'budget',
        eyebrow: 'Бюджетно',
        title: 'Где поесть вкусно без лишних затрат',
        description: 'Практичные варианты по цене и качеству, когда хочется надежный выбор без переплаты.',
        cta: 'Показать доступные места'
    }
];

function scoreCollectionRestaurant(restaurant: Restaurant, collectionId: CuratedCollectionId): { score: number; reason: string } {
    const cuisine = restaurant.cuisine.toLowerCase();
    const isLocalCuisine = cuisine.includes('кыргыз') || cuisine.includes('восточ');
    const isAffordable = restaurant.priceLevel === '$' || restaurant.priceLevel === '$$';
    const isMidRange = restaurant.priceLevel === '$$';

    if (collectionId === 'tourist') {
        return {
            score: restaurant.rating * 15 + restaurant.popularity * 0.45 + (isLocalCuisine ? 20 : 8),
            reason: isLocalCuisine
                ? 'Хороший выбор для знакомства с городом: заметное заведение с локальной кухней и сильной репутацией.'
                : 'Подходит гостям города за счет рейтинга, узнаваемости и сильной общей оценки.'
        };
    }

    if (collectionId === 'family') {
        return {
            score: restaurant.rating * 14 + restaurant.popularity * 0.28 + (isMidRange ? 16 : 8) + (isAffordable ? 10 : 0),
            reason: 'Сбалансированный вариант для семейного визита: хороший рейтинг, комфортная цена и понятный формат.'
        };
    }

    return {
        score: restaurant.rating * 12 + restaurant.popularity * 0.24 + (isAffordable ? 24 : 4),
        reason: 'Сильный вариант по соотношению цены и качества, если нужен практичный выбор без переплаты.'
    };
}

export function getCuratedCollections(restaurants: Restaurant[]): CuratedCollectionResult[] {
    return curatedCollections
        .map((collection) => {
            const candidate = restaurants
                .map((restaurant) => ({
                    restaurant,
                    ...scoreCollectionRestaurant(restaurant, collection.id)
                }))
                .sort((left, right) => right.score - left.score)[0];

            if (!candidate) {
                return null;
            }

            return {
                collection,
                restaurant: candidate.restaurant,
                reason: candidate.reason
            };
        })
        .filter((item): item is CuratedCollectionResult => item !== null);
}

export function getCollectionFilters(collectionId: CuratedCollectionId): RestaurantFilters {
    if (collectionId === 'tourist') {
        return {
            cuisine: 'Кыргызская',
            minRating: 4.5,
            sortBy: 'popularity',
            priceLevel: 'all',
            openNow: false,
            nearbyOnly: false,
            maxDistanceKm: 3
        };
    }

    if (collectionId === 'family') {
        return {
            cuisine: 'Все',
            minRating: 4,
            sortBy: 'rating',
            priceLevel: '$$',
            openNow: false,
            nearbyOnly: false,
            maxDistanceKm: 3
        };
    }

    return {
        cuisine: 'Все',
        minRating: 4,
        sortBy: 'popularity',
        priceLevel: '$$',
        openNow: false,
        nearbyOnly: false,
        maxDistanceKm: 3
    };
}