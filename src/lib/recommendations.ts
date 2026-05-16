import { Restaurant } from '@/types/restaurant';

export type SmartMomentId = 'breakfast' | 'quick-lunch' | 'evening' | 'open-now';

export interface TimeSnapshot {
    label: string;
    minutes: number;
}

export interface SmartMomentDefinition {
    id: SmartMomentId;
    label: string;
    title: string;
    description: string;
    emptyState: string;
}

export interface ScoredRestaurant {
    restaurant: Restaurant;
    score: number;
    reason: string;
    isOpen: boolean;
}

export const smartMoments: SmartMomentDefinition[] = [
    {
        id: 'breakfast',
        label: 'Утро',
        title: 'Куда пойти утром',
        description: 'Спокойные места для завтрака, кофе и мягкого старта дня.',
        emptyState: 'Сейчас мало заведений, которые подходят под утренний сценарий. Попробуйте открыть полный каталог.'
    },
    {
        id: 'quick-lunch',
        label: 'Обед',
        title: 'Куда выбраться на быстрый обед',
        description: 'Популярные и удобные варианты, когда нужно быстро поесть без долгого выбора.',
        emptyState: 'Под этот сценарий пока нет явных лидеров. Посмотрите соседние варианты в каталоге.'
    },
    {
        id: 'evening',
        label: 'Вечер',
        title: 'Куда пойти вечером',
        description: 'Более атмосферные заведения для ужина, встреч и неспешного отдыха.',
        emptyState: 'Вечерние рекомендации сейчас недоступны. Попробуйте общий список заведений.'
    },
    {
        id: 'open-now',
        label: 'Открыто',
        title: 'Что открыто прямо сейчас',
        description: 'Актуальная подборка заведений, которые должны работать в текущий момент.',
        emptyState: 'Похоже, сейчас нет заведений, которые точно попадают в текущее окно работы.'
    }
];

function parseTimeToMinutes(value: string): number {
    const [hours, minutes] = value.split(':').map(Number);
    return hours * 60 + minutes;
}

export function parseWorkingHours(workingHours: string): { open: number; close: number } {
    const [openRaw, closeRaw] = workingHours.split('—').map((part) => part.trim());

    return {
        open: parseTimeToMinutes(openRaw),
        close: parseTimeToMinutes(closeRaw)
    };
}

export function isRestaurantOpen(restaurant: Restaurant, currentMinutes: number): boolean {
    const { open, close } = parseWorkingHours(restaurant.workingHours);

    if (close >= open) {
        return currentMinutes >= open && currentMinutes <= close;
    }

    return currentMinutes >= open || currentMinutes <= close;
}

export function getCurrentTimeSnapshot(): TimeSnapshot {
    const formatter = new Intl.DateTimeFormat('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Bishkek'
    });

    const parts = formatter.formatToParts(new Date());
    const hours = Number(parts.find((part) => part.type === 'hour')?.value ?? '12');
    const minutes = Number(parts.find((part) => part.type === 'minute')?.value ?? '00');

    return {
        label: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`,
        minutes: hours * 60 + minutes
    };
}

export function getDefaultMomentId(currentMinutes: number): SmartMomentId {
    if (currentMinutes >= 360 && currentMinutes < 660) {
        return 'breakfast';
    }

    if (currentMinutes >= 660 && currentMinutes < 960) {
        return 'quick-lunch';
    }

    if (currentMinutes >= 960 && currentMinutes < 1380) {
        return 'evening';
    }

    return 'open-now';
}

function scoreRestaurant(restaurant: Restaurant, momentId: SmartMomentId, currentMinutes: number): ScoredRestaurant {
    const isOpen = isRestaurantOpen(restaurant, currentMinutes);
    const cuisine = restaurant.cuisine.toLowerCase();
    const { close } = parseWorkingHours(restaurant.workingHours);
    const closesLate = close >= 1260 || close <= 180;
    const isCoffeeSpot = cuisine.includes('коф');
    const isAffordable = restaurant.priceLevel === '$' || restaurant.priceLevel === '$$';

    if (momentId === 'breakfast') {
        const breakfastScore =
            (isOpen ? 35 : 0) +
            (isCoffeeSpot ? 25 : 0) +
            (isAffordable ? 16 : 8) +
            restaurant.rating * 10 +
            restaurant.popularity * 0.18;

        return {
            restaurant,
            score: breakfastScore,
            reason: isCoffeeSpot
                ? 'Хороший вариант для кофе, легкого завтрака и спокойного начала дня.'
                : 'Подходит для утреннего визита за счет рейтинга, комфорта и удобного чека.',
            isOpen
        };
    }

    if (momentId === 'quick-lunch') {
        const lunchScore =
            (isOpen ? 35 : 0) +
            (isAffordable ? 22 : 8) +
            restaurant.popularity * 0.3 +
            restaurant.rating * 12;

        return {
            restaurant,
            score: lunchScore,
            reason: 'Сильный кандидат для быстрого обеда: популярен, доступен по цене и стабилен по рейтингу.',
            isOpen
        };
    }

    if (momentId === 'evening') {
        const eveningScore =
            (isOpen ? 30 : 0) +
            (closesLate ? 18 : 0) +
            (restaurant.priceLevel === '$$$' ? 16 : 8) +
            restaurant.rating * 14 +
            restaurant.popularity * 0.24;

        return {
            restaurant,
            score: eveningScore,
            reason: 'Подходит для вечернего выхода благодаря высокому рейтингу, атмосфере и удобному времени работы.',
            isOpen
        };
    }

    const openNowScore = (isOpen ? 50 : 0) + restaurant.rating * 14 + restaurant.popularity * 0.24;

    return {
        restaurant,
        score: openNowScore,
        reason: isOpen
            ? 'Заведение открыто прямо сейчас и остается одним из самых сильных по рейтингу и популярности.'
            : 'Даже если время работы спорное, это сильный вариант по качеству и отзывам.',
        isOpen
    };
}

export function getRecommendedRestaurants(
    restaurants: Restaurant[],
    momentId: SmartMomentId,
    currentMinutes: number
): ScoredRestaurant[] {
    return restaurants
        .map((restaurant) => scoreRestaurant(restaurant, momentId, currentMinutes))
        .sort((left, right) => right.score - left.score)
        .slice(0, 3);
}

export function getRestaurantRecommendation(restaurant: Restaurant, currentMinutes: number): ScoredRestaurant {
    const momentId = getBestMomentIdForRestaurant(restaurant, currentMinutes);
    return scoreRestaurant(restaurant, momentId, currentMinutes);
}

export function getBestMomentIdForRestaurant(restaurant: Restaurant, currentMinutes: number): SmartMomentId {
    const moments: SmartMomentId[] = ['breakfast', 'quick-lunch', 'evening', 'open-now'];

    return moments
        .map((momentId) => ({
            momentId,
            score: scoreRestaurant(restaurant, momentId, currentMinutes).score
        }))
        .sort((left, right) => right.score - left.score)[0].momentId;
}