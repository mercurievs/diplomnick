"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Restaurant } from '@/types/restaurant';
import { RatingBadge } from '@/components/ui/RatingBadge';
import { Skeleton } from '@/components/ui/Skeleton';

interface RestaurantCardProps {
    restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
    const [isImageLoading, setIsImageLoading] = useState(true);

    return (
        <article className="group overflow-hidden rounded-2xl border border-slate-200/70 bg-surface shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-cardHover">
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
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-primary/55 to-transparent" />
            </div>
            <div className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                    <h3 className="text-lg font-semibold text-textPrimary">{restaurant.name}</h3>
                    <RatingBadge rating={restaurant.rating} reviewCount={restaurant.reviewCount} />
                </div>
                <div className="flex items-center justify-between text-sm text-textSecondary">
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{restaurant.cuisine}</span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{restaurant.priceLevel}</span>
                </div>
                <p className="line-clamp-2 text-sm text-textSecondary">{restaurant.shortDescription}</p>
                <p className="text-sm text-textSecondary">{restaurant.address}</p>
                <Link
                    href={`/restaurant/${restaurant.slug}`}
                    className="inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-white transition duration-300 hover:-translate-y-0.5 hover:bg-secondary"
                >
                    Подробнее
                </Link>
            </div>
        </article>
    );
}
