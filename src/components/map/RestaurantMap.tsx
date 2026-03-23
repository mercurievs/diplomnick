"use client";

import { Restaurant } from '@/types/restaurant';
import { MapClient } from '@/components/map/MapClient';

interface RestaurantMapProps {
    restaurant: Restaurant;
}

export function RestaurantMap({ restaurant }: RestaurantMapProps) {
    return <MapClient restaurants={[restaurant]} focus={restaurant.coordinates} zoom={15} />;
}
