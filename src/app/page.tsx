import Link from 'next/link';
import { Header } from '@/components/layout/Header';

export default function HomePage() {
    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <section className="glass-surface relative overflow-hidden rounded-3xl p-8 shadow-surface md:p-12">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-secondary/20 blur-3xl" />
                    <div className="pointer-events-none absolute -left-10 bottom-0 h-52 w-52 rounded-full bg-accent/20 blur-3xl" />
                    <div className="relative max-w-3xl space-y-5">
                        <p className="brand-pill inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.2em] text-textSecondary">
                            Naryn Eats - многостраничный гид по гастрономии Нарына
                        </p>
                        <h1 className="text-gradient text-4xl font-semibold leading-tight sm:text-5xl">
                            Выбирайте заведения по сценарию, атмосфере и времени дня
                        </h1>
                        <p className="text-base leading-7 text-textSecondary sm:text-lg">
                            Сайт теперь разделен на отдельные страницы: каталог, умные подборки, интерактивная карта, информация о
                            проекте и контакты.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link
                                href="/catalog"
                                className="inline-flex h-11 items-center rounded-xl bg-gradient-to-r from-primary to-secondary px-5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5"
                            >
                                Перейти в каталог
                            </Link>
                            <Link
                                href="/discover"
                                className="inline-flex h-11 items-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-textPrimary transition duration-300 hover:-translate-y-0.5 hover:bg-slate-50"
                            >
                                Открыть подборки
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="stagger-grid grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    <Link href="/catalog" className="glass-surface rounded-2xl p-5 shadow-surface transition hover:-translate-y-1">
                        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-secondary">01</p>
                        <h2 className="mt-3 text-2xl font-semibold text-textPrimary">Каталог</h2>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Поиск, фильтры, карточки и быстрый переход к страницам заведений.</p>
                    </Link>
                    <Link href="/discover" className="glass-surface rounded-2xl p-5 shadow-surface transition hover:-translate-y-1">
                        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-secondary">02</p>
                        <h2 className="mt-3 text-2xl font-semibold text-textPrimary">Подборки</h2>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Сценарии выбора: время дня, туристические и семейные рекомендации.</p>
                    </Link>
                    <Link href="/map" className="glass-surface rounded-2xl p-5 shadow-surface transition hover:-translate-y-1">
                        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-secondary">03</p>
                        <h2 className="mt-3 text-2xl font-semibold text-textPrimary">Карта</h2>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Отдельная карта со всеми заведениями и переходами в карточки ресторанов.</p>
                    </Link>
                    <Link href="/about" className="glass-surface rounded-2xl p-5 shadow-surface transition hover:-translate-y-1">
                        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-secondary">04</p>
                        <h2 className="mt-3 text-2xl font-semibold text-textPrimary">О проекте</h2>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Цель проекта, ценность для города и основные функции платформы.</p>
                    </Link>
                </section>
            </main>
        </div>
    );
}
