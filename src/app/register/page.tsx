"use client";

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
    const router = useRouter();
    const { register } = useAuth();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            await register(username.trim(), email.trim().toLowerCase(), password);
            router.push('/catalog');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Ошибка регистрации');
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-md px-4 py-12 sm:px-6 lg:px-8">
                <section className="glass-surface rounded-3xl p-8 shadow-surface">
                    <h1 className="text-3xl font-semibold text-textPrimary">Регистрация</h1>
                    <p className="mt-2 text-textSecondary">Создайте аккаунт, чтобы оставлять отзывы и вести собственный список мест.</p>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                        <input
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                            placeholder="Имя пользователя"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none ring-secondary transition focus:ring-2"
                        />
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="Email"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none ring-secondary transition focus:ring-2"
                        />
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            minLength={8}
                            required
                            placeholder="Пароль (минимум 8 символов)"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none ring-secondary transition focus:ring-2"
                        />

                        {error ? <p className="text-sm text-red-600">{error}</p> : null}

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="h-11 w-full rounded-xl bg-primary text-sm font-semibold text-white transition hover:bg-secondary disabled:opacity-60"
                        >
                            {isLoading ? 'Создаем аккаунт...' : 'Зарегистрироваться'}
                        </button>
                    </form>
                </section>
            </main>
        </div>
    );
}
