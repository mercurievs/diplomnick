import { Restaurant, RestaurantFilters, Review } from '@/types/restaurant';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8010';
const FALLBACK_IMAGE =
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1400&q=80';

interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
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
        reviews: restaurant.reviews?.map(mapReview) ?? []
    };
}

export async function fetchRestaurants(
    query: string,
    filters: RestaurantFilters
): Promise<{ data: Restaurant[]; total: number }> {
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

    params.set('ordering', filters.sortBy === 'rating' ? '-rating' : '-popularity');

    const response = await fetch(`${API_BASE_URL}/api/restaurants/?${params.toString()}`, {
        cache: 'no-store'
    });

    if (!response.ok) {
        throw new Error('Failed to load restaurants');
    }

    const payload = (await response.json()) as PaginatedResponse<BackendRestaurant>;

    return {
        data: payload.results.map(mapRestaurant),
        total: payload.count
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
