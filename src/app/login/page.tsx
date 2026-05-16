"use client";

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/context/AuthContext';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            await login(username, password);
            router.push('/catalog');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ошибка входа');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-md px-4 py-12 sm:px-6 lg:px-8">
                <section className="glass-surface rounded-3xl p-8 shadow-surface">
                    <h1 className="text-3xl font-semibold text-textPrimary">Вход</h1>
                    <p className="mt-2 text-textSecondary">Войдите, чтобы оставлять отзывы и сохранять заведения в избранное.</p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Имя пользователя"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none ring-secondary transition focus:ring-2"
                        />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="Пароль"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none ring-secondary transition focus:ring-2"
                        />

                        {error ? <p className="text-sm text-red-600">{error}</p> : null}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-white transition hover:bg-secondary disabled:opacity-60"
                        >
                            {isLoading ? 'Входим...' : 'Войти'}
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}
