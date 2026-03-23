"use client";

import 'leaflet/dist/leaflet.css';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Icon } from 'leaflet';
import { Restaurant } from '@/types/restaurant';

const MapContainer = dynamic(() => import('react-leaflet').then((mod) => mod.MapContainer), {
    ssr: false
});
const TileLayer = dynamic(() => import('react-leaflet').then((mod) => mod.TileLayer), {
    ssr: false
});
const Marker = dynamic(() => import('react-leaflet').then((mod) => mod.Marker), {
    ssr: false
});
const Popup = dynamic(() => import('react-leaflet').then((mod) => mod.Popup), {
    ssr: false
});

interface MapClientProps {
    restaurants: Restaurant[];
    focus?: { lat: number; lng: number };
    zoom?: number;
}

export function MapClient({ restaurants, focus, zoom = 13 }: MapClientProps) {
    const center = focus ?? restaurants[0]?.coordinates ?? { lat: 41.428, lng: 75.992 };
    const [icon, setIcon] = useState<Icon | undefined>(undefined);

    useEffect(() => {
        let mounted = true;

        async function loadIcon() {
            const L = await import('leaflet');
            if (!mounted) {
                return;
            }

            setIcon(
                new L.Icon({
                    iconUrl: '/marker.svg',
                    iconRetinaUrl: '/marker.svg',
                    iconSize: [36, 36],
                    iconAnchor: [18, 36],
                    popupAnchor: [0, -30]
                })
            );
        }

        loadIcon();

        return () => {
            mounted = false;
        };
    }, []);

    return (
        <MapContainer
            center={[center.lat, center.lng]}
            zoom={zoom}
            scrollWheelZoom={false}
            className="h-[420px] w-full rounded-2xl border border-slate-200/80 shadow-surface"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {restaurants.map((restaurant) => (
                <Marker
                    key={restaurant.id}
                    position={[restaurant.coordinates.lat, restaurant.coordinates.lng]}
                    {...(icon ? { icon } : {})}
                >
                    <Popup>
                        <div className="space-y-1">
                            <p className="font-semibold text-primary">{restaurant.name}</p>
                            <p className="text-sm text-slate-600">{restaurant.cuisine} • {restaurant.rating.toFixed(1)}</p>
                            <p className="text-xs text-slate-500">{restaurant.address}</p>
                            <Link href={`/restaurant/${restaurant.slug}`} className="text-sm font-medium text-secondary">
                                Открыть страницу
                            </Link>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
