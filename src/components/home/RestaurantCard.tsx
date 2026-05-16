"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Restaurant } from '@/types/restaurant';
import { RatingBadge } from '@/components/ui/RatingBadge';
import { Skeleton } from '@/components/ui/Skeleton';
import { getRestaurantVibes } from '@/lib/vibes';

interface RestaurantCardProps {
    restaurant: Restaurant;
    isInCompare?: boolean;
    compareDisabled?: boolean;
    onToggleCompare?: (restaurant: Restaurant) => void;
}

export function RestaurantCard({
    restaurant,
    isInCompare = false,
    compareDisabled = false,
    onToggleCompare,
}: RestaurantCardProps) {
    const [isImageLoading, setIsImageLoading] = useState(true);
    const vibes = getRestaurantVibes(restaurant).slice(0, 2);

    return (
        <article className="group overflow-hidden rounded-2xl border border-slate-200/70 bg-white/90 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-cardHover">
            <div className="relative h-52 overflow-hidden">
                {isImageLoading ? <Skeleton className="absolute inset-0" /> : null}
                <Image
                    src={restaurant.heroImage}
                    alt={restaurant.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                    onLoad={() => setIsImageLoading(false)}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-900/65 to-transparent" />
            </div>
            <div className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold leading-tight text-textPrimary">{restaurant.name}</h3>
                    <RatingBadge rating={restaurant.rating} reviewCount={restaurant.reviewCount} />
                </div>
                <div className="flex items-center justify-between text-sm text-textSecondary">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{restaurant.cuisine}</span>
                    <div className="flex items-center gap-2">
                        {typeof restaurant.distanceKm === 'number' ? (
                            <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-700">
                                {restaurant.distanceKm.toFixed(1)} км
                            </span>
                        ) : null}
                        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{restaurant.priceLevel}</span>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2">
                    {vibes.map((vibe) => (
                        <span
                            key={vibe.id}
                            className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700"
                        >
                            {vibe.label}
                        </span>
                    ))}
                </div>
                <p className="line-clamp-2 text-sm leading-6 text-textSecondary">{restaurant.shortDescription}</p>
                <p className="text-sm text-textSecondary">{restaurant.address}</p>
                <div className="flex flex-wrap items-center gap-2">
                    <Link
                        href={`/restaurant/${restaurant.slug}`}
                        className="inline-flex h-10 items-center rounded-xl bg-gradient-to-r from-primary to-secondary px-4 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5"
                    >
                        Подробнее
                    </Link>
                    {onToggleCompare ? (
                        <button
                            type="button"
                            onClick={() => onToggleCompare(restaurant)}
                            disabled={compareDisabled && !isInCompare}
                            className={[
                                'inline-flex h-10 items-center rounded-xl px-4 text-sm font-medium transition duration-300',
                                isInCompare
                                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                                    : 'border border-slate-200 bg-white text-textPrimary hover:bg-slate-50',
                                compareDisabled && !isInCompare ? 'cursor-not-allowed opacity-60' : ''
                            ].join(' ')}
                        >
                            {isInCompare ? 'В сравнении' : 'Сравнить'}
                        </button>
                    ) : null}
                </div>
            </div>
        </article>
    );
}
