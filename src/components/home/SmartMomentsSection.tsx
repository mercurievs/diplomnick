"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { RatingBadge } from '@/components/ui/RatingBadge';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Skeleton } from '@/components/ui/Skeleton';
import {
    getCurrentTimeSnapshot,
    getDefaultMomentId,
    getRecommendedRestaurants,
    smartMoments,
    SmartMomentId,
    TimeSnapshot
} from '@/lib/recommendations';
import { Restaurant } from '@/types/restaurant';

interface SmartMomentsSectionProps {
    restaurants: Restaurant[];
    isLoading: boolean;
    onApplyMoment: (momentId: SmartMomentId) => void;
}

export function SmartMomentsSection({ restaurants, isLoading, onApplyMoment }: SmartMomentsSectionProps) {
    const [timeSnapshot, setTimeSnapshot] = useState<TimeSnapshot>(() => getCurrentTimeSnapshot());
    const [selectedMomentId, setSelectedMomentId] = useState<SmartMomentId>(() => getDefaultMomentId(getCurrentTimeSnapshot().minutes));

    useEffect(() => {
        const intervalId = window.setInterval(() => {
            setTimeSnapshot(getCurrentTimeSnapshot());
        }, 60000);

        return () => {
            window.clearInterval(intervalId);
        };
    }, []);

    const selectedMoment = smartMoments.find((moment) => moment.id === selectedMomentId) ?? smartMoments[0];
    const recommendations = getRecommendedRestaurants(restaurants, selectedMoment.id, timeSnapshot.minutes);

    function handleMomentClick(momentId: SmartMomentId) {
        setSelectedMomentId(momentId);
    }

    function handleApplyMoment() {
        onApplyMoment(selectedMoment.id);
        document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    return (
        <section className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <SectionTitle
                    title="Куда пойти сейчас"
                    subtitle="Умная подборка по времени дня: сайт сам предлагает лучшие заведения для утра, обеда, вечера и текущего момента."
                />
                <div className="glass-surface inline-flex items-center gap-3 self-start rounded-full px-4 py-2 text-sm text-textSecondary shadow-surface">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    <span>Сейчас в Нарыне: {timeSnapshot.label}</span>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[280px,minmax(0,1fr)]">
                <aside className="glass-surface space-y-5 rounded-3xl p-5 shadow-surface animate-scaleIn">
                    <div className="space-y-2">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-secondary">Smart guide</p>
                        <h3 className="text-2xl font-semibold text-textPrimary">{selectedMoment.title}</h3>
                        <p className="text-sm leading-6 text-textSecondary">{selectedMoment.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {smartMoments.map((moment) => {
                            const isActive = moment.id === selectedMoment.id;

                            return (
                                <button
                                    key={moment.id}
                                    type="button"
                                    onClick={() => handleMomentClick(moment.id)}
                                    className={[
                                        'rounded-full px-4 py-2 text-sm font-medium transition duration-300',
                                        isActive
                                            ? 'bg-primary text-white shadow-card'
                                            : 'bg-white text-textSecondary hover:-translate-y-0.5 hover:bg-slate-50'
                                    ].join(' ')}
                                >
                                    {moment.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="rounded-2xl bg-slate-950 px-4 py-4 text-white shadow-card">
                        <p className="text-sm text-white/70">Сценарий для каталога</p>
                        <p className="mt-2 text-sm leading-6 text-white/90">
                            Нажмите кнопку ниже, и каталог сразу применит подходящие фильтры под выбранный сценарий.
                        </p>
                        <button
                            type="button"
                            onClick={handleApplyMoment}
                            className="mt-4 inline-flex h-11 items-center justify-center rounded-xl bg-accent px-4 text-sm font-semibold text-slate-950 transition duration-300 hover:-translate-y-0.5"
                        >
                            Показать в каталоге
                        </button>
                    </div>
                </aside>

                {isLoading ? (
                    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <Skeleton key={index.toString()} className="h-[360px] w-full" />
                        ))}
                    </div>
                ) : recommendations.length === 0 ? (
                    <div className="glass-surface flex min-h-[280px] items-center justify-center rounded-3xl p-8 text-center text-textSecondary shadow-surface">
                        {selectedMoment.emptyState}
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
                        {recommendations.map(({ restaurant, reason, isOpen }, index) => (
                            <article
                                key={restaurant.id}
                                style={{ animationDelay: `${index * 70}ms` }}
                                className="glass-surface overflow-hidden rounded-3xl shadow-surface animate-fadeInUp"
                            >
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={restaurant.heroImage}
                                        alt={restaurant.name}
                                        fill
                                        sizes="(max-width: 768px) 100vw, (max-width: 1400px) 50vw, 33vw"
                                        className="object-cover transition duration-500 hover:scale-105"
                                    />
                                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/75 to-transparent" />
                                    <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/92 px-3 py-1 text-xs font-semibold text-slate-900">
                                        {selectedMoment.label}
                                    </div>
                                </div>

                                <div className="space-y-4 p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-xl font-semibold text-textPrimary">{restaurant.name}</h3>
                                            <p className="mt-1 text-sm text-textSecondary">{restaurant.cuisine} • {restaurant.priceLevel}</p>
                                        </div>
                                        <RatingBadge rating={restaurant.rating} reviewCount={restaurant.reviewCount} />
                                    </div>

                                    <p className="text-sm leading-6 text-textSecondary">{reason}</p>

                                    <div className="grid gap-2 rounded-2xl bg-white/80 p-4 text-sm text-textSecondary">
                                        <div className="flex items-center justify-between gap-3">
                                            <span>Статус</span>
                                            <span className={isOpen ? 'font-semibold text-emerald-600' : 'font-semibold text-rose-600'}>
                                                {isOpen ? 'Открыто сейчас' : 'Сейчас закрыто'}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <span>Время работы</span>
                                            <span className="font-medium text-textPrimary">{restaurant.workingHours}</span>
                                        </div>
                                        <div className="flex items-center justify-between gap-3">
                                            <span>Адрес</span>
                                            <span className="text-right font-medium text-textPrimary">{restaurant.address}</span>
                                        </div>
                                    </div>

                                    <Link
                                        href={`/restaurant/${restaurant.slug}`}
                                        className="inline-flex h-11 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-secondary"
                                    >
                                        Открыть карточку
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}