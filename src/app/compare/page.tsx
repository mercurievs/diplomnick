"use client";

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Restaurant } from '@/types/restaurant';

export default function ComparePage() {
    const [items, setItems] = useState<Restaurant[]>([]);

    useEffect(() => {
        if (typeof window === 'undefined') {
            return;
        }

        const rawItems = window.localStorage.getItem('naryn_eats_compare_restaurants');
        if (!rawItems) {
            return;
        }

        try {
            const parsed = JSON.parse(rawItems) as Restaurant[];
            if (Array.isArray(parsed)) {
                const timeoutId = window.setTimeout(() => {
                    setItems(parsed.slice(0, 3));
                }, 0);

                return () => {
                    window.clearTimeout(timeoutId);
                };
            }
        } catch {
            window.localStorage.removeItem('naryn_eats_compare_restaurants');
        }
    }, []);

    function persist(next: Restaurant[]) {
        setItems(next);
        if (typeof window !== 'undefined') {
            window.localStorage.setItem('naryn_eats_compare_restaurants', JSON.stringify(next));
        }
    }

    function removeItem(id: string) {
        persist(items.filter((item) => item.id !== id));
    }

    const bestByRating = useMemo(() => {
        if (items.length === 0) {
            return null;
        }
        return [...items].sort((a, b) => b.rating - a.rating)[0];
    }, [items]);

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
                <SectionTitle
                    title="Сравнение заведений"
                    subtitle="Сравнивайте до 3 заведений по рейтингу, цене, расстоянию и времени работы в одном экране."
                />

                {items.length === 0 ? (
                    <div className="empty-state-panel rounded-3xl p-8 text-center shadow-surface">
                        <p className="text-base font-semibold text-textPrimary">Пока нет заведений для сравнения</p>
                        <p className="mt-2 text-sm text-textSecondary">
                            Добавьте карточки через кнопку Сравнить в каталоге, и они появятся на этой странице.
                        </p>
                        <Link
                            href="/catalog"
                            className="mt-5 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-secondary"
                        >
                            Перейти в каталог
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {items.map((item) => (
                                <article key={item.id} className="glass-surface float-in rounded-2xl p-5 shadow-surface">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <h3 className="text-lg font-semibold text-textPrimary">{item.name}</h3>
                                            <p className="mt-1 text-sm text-textSecondary">{item.cuisine} · {item.priceLevel}</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => removeItem(item.id)}
                                            className="rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50"
                                        >
                                            Убрать
                                        </button>
                                    </div>
                                    <div className="mt-4 space-y-2 text-sm text-textSecondary">
                                        <p><span className="font-medium text-textPrimary">Рейтинг:</span> {item.rating.toFixed(1)}</p>
                                        <p><span className="font-medium text-textPrimary">Отзывы:</span> {item.reviewCount}</p>
                                        <p><span className="font-medium text-textPrimary">Расстояние:</span> {typeof item.distanceKm === 'number' ? `${item.distanceKm.toFixed(1)} км` : '—'}</p>
                                        <p><span className="font-medium text-textPrimary">Часы:</span> {item.workingHours}</p>
                                    </div>
                                    <Link
                                        href={`/restaurant/${item.slug}`}
                                        className="mt-4 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-secondary"
                                    >
                                        Открыть карточку
                                    </Link>
                                </article>
                            ))}
                        </div>

                        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-surface">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-sm font-semibold text-textPrimary">Итоговая сравнительная таблица</p>
                                {bestByRating ? (
                                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                                        Лидер по рейтингу: {bestByRating.name}
                                    </span>
                                ) : null}
                            </div>
                            <div className="mt-3 overflow-x-auto">
                                <table className="min-w-full text-sm">
                                    <thead>
                                        <tr className="border-b border-slate-100 text-left text-textSecondary">
                                            <th className="py-2 pr-4">Заведение</th>
                                            <th className="py-2 pr-4">Кухня</th>
                                            <th className="py-2 pr-4"><span className="inline-flex items-center gap-1"><span className="metric-dot metric-dot-rating" />Рейтинг</span></th>
                                            <th className="py-2 pr-4"><span className="inline-flex items-center gap-1"><span className="metric-dot metric-dot-price" />Цена</span></th>
                                            <th className="py-2 pr-4"><span className="inline-flex items-center gap-1"><span className="metric-dot metric-dot-distance" />Расстояние</span></th>
                                            <th className="py-2 pr-4"><span className="inline-flex items-center gap-1"><span className="metric-dot metric-dot-time" />Время</span></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {items.map((item) => (
                                            <tr key={`row-${item.id}`} className="border-b border-slate-100 transition hover:bg-slate-50/70">
                                                <td className="py-2 pr-4 font-medium text-textPrimary">{item.name}</td>
                                                <td className="py-2 pr-4 text-textSecondary">{item.cuisine}</td>
                                                <td className="py-2 pr-4 text-textSecondary">{item.rating.toFixed(1)}</td>
                                                <td className="py-2 pr-4 text-textSecondary">{item.priceLevel}</td>
                                                <td className="py-2 pr-4 text-textSecondary">{typeof item.distanceKm === 'number' ? `${item.distanceKm.toFixed(1)} км` : '—'}</td>
                                                <td className="py-2 pr-4 text-textSecondary">{item.workingHours}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
