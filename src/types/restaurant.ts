export type PriceLevel = '$' | '$$' | '$$$';

export interface Review {
    id: string;
    author: string;
    rating: number;
    date: string;
    text: string;
}

export interface Restaurant {
    id: string;
    slug: string;
    name: string;
    cuisine: string;
    rating: number;
    reviewCount: number;
    priceLevel: PriceLevel;
    popularity: number;
    address: string;
    phone: string;
    email?: string;
    website?: string;
    workingHours: string;
    description: string;
    shortDescription: string;
    heroImage: string;
    gallery: string[];
    coordinates: {
        lat: number;
        lng: number;
    };
    reviews: Review[];
}

export interface RestaurantFilters {
    cuisine: string;
    minRating: number;
    sortBy: 'popularity' | 'rating';
    priceLevel: 'all' | PriceLevel;
}
