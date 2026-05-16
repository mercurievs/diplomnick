"use client";

import Image from 'next/image';
import Link from 'next/link';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Skeleton } from '@/components/ui/Skeleton';
import { RatingBadge } from '@/components/ui/RatingBadge';
import { CuratedCollectionId, getCuratedCollections } from '@/lib/collections';
import { Restaurant } from '@/types/restaurant';

interface CuratedCollectionsSectionProps {
    restaurants: Restaurant[];
    isLoading: boolean;
    onApplyCollection: (collectionId: CuratedCollectionId) => void;
}

export function CuratedCollectionsSection({ restaurants, isLoading, onApplyCollection }: CuratedCollectionsSectionProps) {
    const collections = getCuratedCollections(restaurants);

    return (
        <section className="space-y-6">
            <SectionTitle
                title="Готовые подборки"
                subtitle="Сценарии выбора для разных ситуаций: для гостей города, семейного ужина и практичного бюджета. Один клик сразу применяет нужную логику к каталогу."
            />

            {isLoading ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, index) => (
                        <Skeleton key={index.toString()} className="h-[430px] w-full" />
                    ))}
                </div>
            ) : collections.length === 0 ? (
                <div className="glass-surface rounded-3xl p-8 text-center text-textSecondary shadow-surface">
                    Подборки станут доступны после загрузки заведений из каталога.
                </div>
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {collections.map(({ collection, restaurant, reason }, index) => (
                        <article
                            key={collection.id}
                            style={{ animationDelay: `${index * 80}ms` }}
                            className="group overflow-hidden rounded-3xl border border-slate-200/70 bg-surface shadow-surface transition duration-300 hover:-translate-y-1.5 hover:shadow-cardHover animate-fadeInUp"
                        >
                            <div className="relative h-52 overflow-hidden">
                                <Image
                                    src={restaurant.heroImage}
                                    alt={restaurant.name}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 33vw"
                                    className="object-cover transition duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 to-transparent" />
                                <div className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-slate-900">
                                    {collection.eyebrow}
                                </div>
                            </div>

                            <div className="space-y-4 p-5">
                                <div className="space-y-2">
                                    <h3 className="text-2xl font-semibold leading-tight text-textPrimary">{collection.title}</h3>
                                    <p className="text-sm leading-6 text-textSecondary">{collection.description}</p>
                                </div>

                                <div className="rounded-2xl bg-slate-50 p-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-lg font-semibold text-textPrimary">{restaurant.name}</p>
                                            <p className="mt-1 text-sm text-textSecondary">{restaurant.cuisine} • {restaurant.priceLevel}</p>
                                        </div>
                                        <RatingBadge rating={restaurant.rating} reviewCount={restaurant.reviewCount} />
                                    </div>
                                    <p className="mt-3 text-sm leading-6 text-textSecondary">{reason}</p>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <button
                                        type="button"
                                        onClick={() => onApplyCollection(collection.id)}
                                        className="inline-flex h-11 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-secondary"
                                    >
                                        {collection.cta}
                                    </button>
                                    <Link
                                        href={`/restaurant/${restaurant.slug}`}
                                        className="inline-flex h-11 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-textPrimary transition duration-300 hover:-translate-y-0.5 hover:bg-slate-50"
                                    >
                                        Открыть карточку
                                    </Link>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}