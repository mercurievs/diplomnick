import { Restaurant, RestaurantFilters, Review } from '@/types/restaurant';
import { getAccessToken } from '@/lib/auth';

const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000').replace(':8010', ':8000');
const FALLBACK_IMAGE =
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80';

interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export interface AuthUser {
    id: number;
    username: string;
    email: string;
    role: 'user' | 'moderator' | 'analyst' | 'admin' | 'super_admin';
    position: string;
}

interface LoginResponse {
    refresh: string;
    access: string;
}

interface FavoriteItem {
    id: number;
    restaurant: number;
    restaurant_slug: string;
    restaurant_name: string;
    created_at: string;
}

export interface AnalyticsEventItem {
    id: number;
    event_type: 'search' | 'open_map' | 'open_restaurant' | 'apply_filters' | 'add_favorite' | 'compare_restaurants' | 'geo_search';
    restaurant_slug: string;
    payload: Record<string, unknown>;
    created_at: string;
}

export interface ModerationReview {
    id: number;
    restaurant: number;
    user: string;
    rating: number;
    comment: string;
    moderation_status: 'pending' | 'approved' | 'rejected';
    created_at: string;
}

export interface AdminUserItem {
    id: number;
    username: string;
    email: string;
    role: 'user' | 'moderator' | 'analyst' | 'admin' | 'super_admin';
    position: string;
    is_staff: boolean;
    is_superuser: boolean;
    is_active: boolean;
    date_joined: string;
}

export interface AnalyticsOverview {
    restaurants_total: number;
    users_total: number;
    reviews_total: number;
    reviews_pending: number;
    reviews_approved: number;
    events_last_7_days: number;
    top_restaurants_by_views: Array<{ slug: string; name: string; view_count: number }>;
    events_breakdown_last_7_days: Array<{ event_type: string; total: number }>;
}

interface BackendReview {
    id: number;
    user: string;
    rating: number;
    comment: string;
    created_at: string;
}

interface BackendRestaurant {
    id: number;
    slug: string;
    name: string;
    description: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    cuisine_type: string;
    price_range: '$' | '$$' | '$$$';
    rating: number;
    total_reviews: number;
    popularity: number;
    opening_time: string;
    closing_time: string;
    latitude: string | number;
    longitude: string | number;
    image_url: string | null;
    distance_km?: number | null;
    reviews?: BackendReview[];
}

function mapReview(review: BackendReview): Review {
    return {
        id: String(review.id),
        author: review.user,
        rating: review.rating,
        text: review.comment,
        date: new Date(review.created_at).toLocaleDateString('ru-RU')
    };
}

function mapRestaurant(restaurant: BackendRestaurant): Restaurant {
    const image = restaurant.image_url ?? FALLBACK_IMAGE;

    return {
        id: String(restaurant.id),
        slug: restaurant.slug,
        name: restaurant.name,
        cuisine: restaurant.cuisine_type,
        rating: restaurant.rating,
        reviewCount: restaurant.total_reviews,
        priceLevel: restaurant.price_range,
        popularity: restaurant.popularity,
        address: restaurant.address,
        phone: restaurant.phone,
        email: restaurant.email,
        website: restaurant.website,
        workingHours: `${restaurant.opening_time.slice(0, 5)} — ${restaurant.closing_time.slice(0, 5)}`,
        description: restaurant.description,
        shortDescription: restaurant.description.slice(0, 140) + (restaurant.description.length > 140 ? '…' : ''),
        heroImage: image,
        gallery: [image, image, image],
        coordinates: {
            lat: Number(restaurant.latitude),
            lng: Number(restaurant.longitude)
        },
        distanceKm: restaurant.distance_km == null ? undefined : Number(restaurant.distance_km),
        reviews: restaurant.reviews?.map(mapReview) ?? []
    };
}

export async function fetchRestaurants(
    query: string,
    filters: RestaurantFilters,
    page: number = 1
): Promise<{ data: Restaurant[]; total: number; nextPage: number | null; previousPage: number | null; totalPages: number }> {
    const params = new URLSearchParams();

    if (query.trim()) {
        params.set('search', query.trim());
    }

    if (filters.cuisine !== 'Все') {
        params.set('cuisine_type', filters.cuisine);
    }

    if (filters.priceLevel !== 'all') {
        params.set('price_range', filters.priceLevel);
    }

    if (filters.minRating > 0) {
        params.set('min_rating', String(filters.minRating));
    }

    if (filters.openNow) {
        params.set('open_now', 'true');
    }

    if (typeof window !== 'undefined') {
        const rawLocation = window.localStorage.getItem('naryn_eats_user_location');
        if (rawLocation) {
            try {
                const parsed = JSON.parse(rawLocation) as { lat: number; lng: number };
                if (Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng)) {
                    params.set('lat', String(parsed.lat));
                    params.set('lng', String(parsed.lng));
                    if (filters.nearbyOnly) {
                        params.set('radius_km', String(filters.maxDistanceKm));
                    }
                }
            } catch {
                // Ignore malformed location cache.
            }
        }
    }

    params.set(
        'ordering',
        filters.sortBy === 'rating'
            ? '-rating'
            : filters.sortBy === 'distance'
                ? 'distance'
                : '-popularity'
    );
    params.set('page', String(page));

    const response = await fetch(`${API_BASE_URL}/api/restaurants/?${params.toString()}`, {
        cache: 'no-store'
    });

    if (!response.ok) {
        throw new Error('Failed to load restaurants');
    }

    const payload = (await response.json()) as PaginatedResponse<BackendRestaurant>;
    const totalPages = Math.max(1, Math.ceil(payload.count / 12));

    const parsePage = (value: string | null): number | null => {
        if (!value) {
            return null;
        }
        try {
            const url = new URL(value);
            const pageValue = Number(url.searchParams.get('page'));
            return Number.isNaN(pageValue) ? null : pageValue;
        } catch {
            return null;
        }
    };

    return {
        data: payload.results.map(mapRestaurant),
        total: payload.count,
        nextPage: parsePage(payload.next),
        previousPage: parsePage(payload.previous),
        totalPages,
    };
}

export async function fetchRestaurantById(id: string): Promise<Restaurant> {
    const response = await fetch(`${API_BASE_URL}/api/restaurants/${id}/`, {
        cache: 'no-store'
    });

    if (!response.ok) {
        throw new Error('Restaurant not found');
    }

    const payload = (await response.json()) as BackendRestaurant;
    return mapRestaurant(payload);
}

export async function registerUser(username: string, email: string, password: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/auth/register/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
    });

    if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        const firstFieldError =
            payload?.username?.[0] ||
            payload?.email?.[0] ||
            payload?.password?.[0] ||
            payload?.non_field_errors?.[0] ||
            payload?.detail;

        throw new Error(firstFieldError || 'Не удалось зарегистрироваться');
    }
}

export async function loginUser(username: string, password: string): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/api/auth/login/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
        throw new Error('Неверный логин или пароль');
    }

    return (await response.json()) as LoginResponse;
}

export async function fetchCurrentUser(): Promise<AuthUser> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Требуется авторизация');
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/user/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Сессия устарела');
    }

    return (await response.json()) as AuthUser;
}

export async function createReview(restaurantId: string, rating: number, comment: string): Promise<void> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт');
    }

    const response = await fetch(`${API_BASE_URL}/api/reviews/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            restaurant: Number(restaurantId),
            rating,
            comment,
        }),
    });

    if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        const detail = payload?.detail || payload?.non_field_errors?.[0] || 'Не удалось отправить отзыв';
        throw new Error(detail);
    }
}

export async function fetchFavorites(): Promise<FavoriteItem[]> {
    const token = getAccessToken();
    if (!token) {
        return [];
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/favorites/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Не удалось загрузить избранное');
    }

    const payload = (await response.json()) as PaginatedResponse<FavoriteItem> | FavoriteItem[];
    if (Array.isArray(payload)) {
        return payload;
    }
    return payload.results;
}

export async function addFavorite(restaurantId: string): Promise<void> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт');
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/favorites/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ restaurant: Number(restaurantId) }),
    });

    if (!response.ok) {
        throw new Error('Не удалось добавить в избранное');
    }
}

export async function removeFavorite(slug: string): Promise<void> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт');
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/favorites/${slug}/`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        throw new Error('Не удалось удалить из избранного');
    }
}

export async function trackAnalyticsEvent(
    eventType: 'search' | 'open_map' | 'open_restaurant' | 'apply_filters' | 'add_favorite' | 'compare_restaurants' | 'geo_search',
    options?: { restaurantSlug?: string; payload?: Record<string, unknown> }
): Promise<void> {
    const token = getAccessToken();
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    await fetch(`${API_BASE_URL}/api/analytics/events/`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
            event_type: eventType,
            restaurant_slug: options?.restaurantSlug ?? '',
            payload: options?.payload ?? {},
        }),
    });
}

export async function fetchMyAnalyticsEvents(): Promise<AnalyticsEventItem[]> {
    const token = getAccessToken()
    if (!token) {
        return [];
    }

    const response = await fetch(`${API_BASE_URL}/api/analytics/me/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        return [];
    }

    const payload = (await response.json()) as PaginatedResponse<AnalyticsEventItem> | AnalyticsEventItem[];
    if (Array.isArray(payload)) {
        return payload;
    }
    return payload.results;
}

export async function fetchAnalyticsOverview(): Promise<AnalyticsOverview> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт администратора');
    }

    const response = await fetch(`${API_BASE_URL}/api/analytics/overview/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Не удалось получить аналитику');
    }

    return (await response.json()) as AnalyticsOverview;
}

export async function fetchModerationReviews(status: 'pending' | 'approved' | 'rejected' = 'pending'): Promise<ModerationReview[]> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт администратора');
    }

    const params = new URLSearchParams({ moderation_status: status });
    const response = await fetch(`${API_BASE_URL}/api/reviews/?${params.toString()}`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Не удалось загрузить отзывы на модерацию');
    }

    const payload = (await response.json()) as PaginatedResponse<ModerationReview> | ModerationReview[];
    if (Array.isArray(payload)) {
        return payload;
    }
    return payload.results;
}

export async function moderateReview(
    reviewId: number,
    moderationStatus: 'approved' | 'rejected',
    moderationNote: string = ''
): Promise<void> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт администратора');
    }

    const response = await fetch(`${API_BASE_URL}/api/reviews/${reviewId}/moderate/`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
            moderation_status: moderationStatus,
            moderation_note: moderationNote,
        }),
    });

    if (!response.ok) {
        throw new Error('Не удалось обновить статус модерации');
    }
}

export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
    const token = getAccessToken();
    if (!token) throw new Error('Нужен вход в аккаунт');

    const response = await fetch(`${API_BASE_URL}/api/auth/change-password/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ old_password: oldPassword, new_password: newPassword }),
    });

    if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload?.detail || 'Не удалось изменить пароль');
    }
}

export async function fetchMyReviews(): Promise<ModerationReview[]> {
    const token = getAccessToken();
    if (!token) return [];

    const response = await fetch(`${API_BASE_URL}/api/auth/user/reviews/`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as PaginatedResponse<ModerationReview> | ModerationReview[];
    if (Array.isArray(payload)) return payload;
    return payload.results;
}

export async function fetchAdminUsers(): Promise<AdminUserItem[]> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт администратора');
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/admin/users/`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!response.ok) {
        throw new Error('Не удалось загрузить список пользователей');
    }

    const payload = (await response.json()) as PaginatedResponse<AdminUserItem> | AdminUserItem[];
    if (Array.isArray(payload)) {
        return payload;
    }
    return payload.results;
}

export async function updateAdminUser(
    userId: number,
    data: Partial<Pick<AdminUserItem, 'role' | 'position' | 'is_staff' | 'is_superuser' | 'is_active'>>
): Promise<void> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт администратора');
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/admin/users/${userId}/`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error('Не удалось обновить пользователя');
    }
}

export async function createAdminUser(data: {
    username: string;
    email: string;
    password: string;
    role: 'user' | 'moderator' | 'analyst' | 'admin' | 'super_admin';
    position: string;
    is_staff: boolean;
    is_superuser: boolean;
    is_active: boolean;
}): Promise<void> {
    const token = getAccessToken();
    if (!token) {
        throw new Error('Нужен вход в аккаунт администратора');
    }

    const response = await fetch(`${API_BASE_URL}/api/auth/admin/users/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        const detail = payload?.detail || payload?.non_field_errors?.[0] || 'Не удалось создать пользователя';
        throw new Error(detail);
    }
}
