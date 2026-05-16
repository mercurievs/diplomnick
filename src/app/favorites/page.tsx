"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Header } from '@/components/layout/Header';
import { fetchFavorites } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';

interface FavoriteEntry {
    id: number;
    restaurant_slug: string;
    restaurant_name: string;
}

export default function FavoritesPage() {
    const { user, isLoading } = useAuth();
    const [items, setItems] = useState<FavoriteEntry[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!user) {
            return;
        }

        fetchFavorites()
            .then((payload) => setItems(payload))
            .catch((err) => setError(err instanceof Error ? err.message : 'Ошибка загрузки избранного'));
    }, [user]);

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-semibold text-textPrimary">Избранные заведения</h1>

                {!isLoading && !user ? (
                    <div className="empty-state-panel mt-6 rounded-3xl p-7 shadow-surface">
                        <p className="text-base font-semibold text-textPrimary">Избранное доступно после входа в аккаунт</p>
                        <p className="mt-2 text-sm text-textSecondary">
                            Авторизуйтесь, чтобы сохранять понравившиеся заведения, сравнивать их и быстро возвращаться к ним.
                        </p>
                        <Link
                            className="mt-5 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-secondary"
                            href="/login"
                        >
                            Войти в аккаунт
                        </Link>
                    </div>
                ) : null}

                {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

                {user ? (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {items.length === 0 ? (
                            <div className="empty-state-panel rounded-3xl p-7 text-textSecondary shadow-surface sm:col-span-2">
                                <p className="text-base font-semibold text-textPrimary">Пока в избранном пусто</p>
                                <p className="mt-2 text-sm">
                                    Открывайте карточки заведений и добавляйте лучшие места, чтобы собрать личную гастро-подборку.
                                </p>
                                <Link
                                    href="/catalog"
                                    className="mt-5 inline-flex h-10 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-textPrimary transition hover:bg-slate-50"
                                >
                                    Перейти в каталог
                                </Link>
                            </div>
                        ) : (
                            items.map((item) => (
                                <article key={item.id} className="rounded-2xl bg-surface p-5 shadow-surface">
                                    <h2 className="text-xl font-semibold text-textPrimary">{item.restaurant_name}</h2>
                                    <Link
                                        href={`/restaurant/${item.restaurant_slug}`}
                                        className="mt-3 inline-flex text-sm font-medium text-secondary hover:text-primary"
                                    >
                                        Открыть карточку
                                    </Link>
                                </article>
                            ))
                        )}
                    </div>
                ) : null}
            </main>
        </div>
    );
}
