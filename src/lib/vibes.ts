import { Restaurant } from '@/types/restaurant';
import { parseWorkingHours } from '@/lib/recommendations';

export interface RestaurantVibe {
    id: string;
    label: string;
    description: string;
    score: number;
}

function closesLate(restaurant: Restaurant): boolean {
    const { close } = parseWorkingHours(restaurant.workingHours);
    return close >= 1320 || close <= 180;
}

export function getRestaurantVibes(restaurant: Restaurant): RestaurantVibe[] {
    const cuisine = restaurant.cuisine.toLowerCase();
    const vibes: RestaurantVibe[] = [];

    if (cuisine.includes('коф')) {
        vibes.push({
            id: 'work-coffee',
            label: 'Кофе и работа',
            description: 'Подходит для спокойной встречи, работы с ноутбуком и неторопливого ритма.',
            score: restaurant.rating * 10 + restaurant.popularity * 0.2 + 18
        });
    }

    if (restaurant.priceLevel === '$$$' && restaurant.rating >= 4.6) {
        vibes.push({
            id: 'date-night',
            label: 'Для впечатления',
            description: 'Сильный вариант для свидания, важной встречи или красивого вечернего выхода.',
            score: restaurant.rating * 14 + restaurant.popularity * 0.24 + 16
        });
    }

    if (restaurant.priceLevel === '$$' && restaurant.rating >= 4.3) {
        vibes.push({
            id: 'family',
            label: 'Для семьи',
            description: 'Сбалансированное место с понятным форматом, удобным чеком и универсальным сценарием визита.',
            score: restaurant.rating * 12 + restaurant.popularity * 0.26 + 14
        });
    }

    if (restaurant.priceLevel !== '$$$' && restaurant.popularity >= 88) {
        vibes.push({
            id: 'quick-bite',
            label: 'Быстро и удобно',
            description: 'Хорошо подходит для практичного выбора, когда важны скорость, понятность и надежность.',
            score: restaurant.rating * 11 + restaurant.popularity * 0.3 + 15
        });
    }

    if (cuisine.includes('кыргыз') || cuisine.includes('восточ')) {
        vibes.push({
            id: 'local-taste',
            label: 'Вкус города',
            description: 'Подходит тем, кто хочет почувствовать локальную гастрономию и более характерный вкус Нарына.',
            score: restaurant.rating * 12 + restaurant.popularity * 0.22 + 17
        });
    }

    if (closesLate(restaurant) && restaurant.rating >= 4.5) {
        vibes.push({
            id: 'evening-out',
            label: 'Вечерняя атмосфера',
            description: 'Лучше раскрывается вечером, когда важны настроение, ритм и более длинный визит.',
            score: restaurant.rating * 13 + restaurant.popularity * 0.24 + 16
        });
    }

    if (restaurant.popularity >= 92) {
        vibes.push({
            id: 'city-favorite',
            label: 'Выбор города',
            description: 'Одно из самых заметных и часто выбираемых мест в каталоге.',
            score: restaurant.rating * 10 + restaurant.popularity * 0.35 + 12
        });
    }

    if (vibes.length === 0) {
        vibes.push({
            id: 'balanced',
            label: 'Универсальный выбор',
            description: 'Подходит для спокойного визита без ярко выраженного сценария, когда нужен надежный вариант.',
            score: restaurant.rating * 10 + restaurant.popularity * 0.2
        });
    }

    return vibes.sort((left, right) => right.score - left.score).slice(0, 3);
}

export function getPrimaryVibe(restaurant: Restaurant): RestaurantVibe {
    return getRestaurantVibes(restaurant)[0];
}