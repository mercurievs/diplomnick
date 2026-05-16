import { Header } from '@/components/layout/Header';
import { SectionTitle } from '@/components/ui/SectionTitle';

export default function AboutPage() {
    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <SectionTitle
                    title="О проекте Naryn Eats"
                    subtitle="Платформа создана как цифровой гастро-гид для жителей и гостей Нарына с акцентом на практичный выбор и современный интерфейс."
                />

                <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-7 text-white shadow-card md:p-10">
                    <div className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full bg-amber-300/20 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-28 left-16 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-8 top-6 h-44 w-44 opacity-50"
                        viewBox="0 0 120 120"
                        fill="none"
                    >
                        <circle cx="60" cy="60" r="46" stroke="rgba(148, 163, 184, 0.45)" strokeWidth="1.5" />
                        <circle cx="60" cy="60" r="30" stroke="rgba(245, 158, 11, 0.45)" strokeWidth="1.5" />
                        <path d="M20 72C42 32 86 36 100 20" stroke="rgba(56, 189, 248, 0.6)" strokeWidth="2" />
                    </svg>
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-10 bottom-2 h-36 w-56 opacity-40"
                        viewBox="0 0 220 120"
                        fill="none"
                    >
                        <path d="M0 98C36 74 54 74 90 88C126 102 150 78 188 66C200 62 212 60 220 62" stroke="rgba(99, 102, 241, 0.55)" strokeWidth="2.2" />
                        <path d="M0 112C38 90 58 88 96 100C132 112 158 96 198 86C208 84 214 84 220 86" stroke="rgba(245, 158, 11, 0.45)" strokeWidth="1.8" />
                    </svg>

                    <div className="relative grid gap-8 lg:grid-cols-[1.5fr,1fr]">
                        <div className="space-y-4">
                            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/80">
                                Local Food Intelligence
                            </p>
                            <h1 className="max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
                                Мы превращаем выбор заведения из случайности в осознанное решение
                            </h1>
                            <p className="max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                                Naryn Eats объединяет каталог, карту, отзывы, персональные сигналы поведения и контекст времени дня,
                                чтобы пользователь быстрее находил место под конкретный сценарий: обед, встреча, семейный ужин или
                                короткий кофе-брейк.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                            <article className="rounded-2xl border border-white/15 bg-white/10 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Режим работы</p>
                                <p className="mt-2 text-2xl font-semibold">24/7</p>
                                <p className="mt-1 text-xs text-white/65">доступ к каталогу и карте</p>
                            </article>
                            <article className="rounded-2xl border border-white/15 bg-white/10 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Сценарии</p>
                                <p className="mt-2 text-2xl font-semibold">4+</p>
                                <p className="mt-1 text-xs text-white/65">умных подборки по времени</p>
                            </article>
                            <article className="rounded-2xl border border-white/15 bg-white/10 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Основа</p>
                                <p className="mt-2 text-2xl font-semibold">Data + UX</p>
                                <p className="mt-1 text-xs text-white/65">аналитика и удобный интерфейс</p>
                            </article>
                        </div>
                    </div>
                </section>

                <section className="stagger-grid grid gap-5 lg:grid-cols-2">
                    <article className="glass-surface rounded-2xl p-6 shadow-surface">
                        <h2 className="text-2xl font-semibold text-textPrimary">Цель проекта</h2>
                        <p className="mt-3 leading-7 text-textSecondary">
                            Сформировать удобный веб-сервис, который помогает быстро находить подходящие кафе и рестораны по времени,
                            сценарию визита, атмосфере и ключевым фильтрам, а также снижает время на выбор при высокой нагрузке
                            информацией.
                        </p>
                    </article>

                    <article className="glass-surface rounded-2xl p-6 shadow-surface">
                        <h2 className="text-2xl font-semibold text-textPrimary">Что отличает платформу</h2>
                        <p className="mt-3 leading-7 text-textSecondary">
                            Помимо классического каталога, сервис включает подборки по контексту времени, гео-сортировку, сравнение
                            заведений и персональные сигналы рекомендаций на основе поведения пользователя.
                        </p>
                    </article>
                </section>

                <section className="stagger-grid grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-surface">
                        <p className="text-xs uppercase tracking-[0.2em] text-secondary">Принцип 01</p>
                        <h3 className="mt-2 text-lg font-semibold text-textPrimary">Быстрое решение</h3>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Главная задача интерфейса: сократить путь от запроса к выбору места.</p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-surface">
                        <p className="text-xs uppercase tracking-[0.2em] text-secondary">Принцип 02</p>
                        <h3 className="mt-2 text-lg font-semibold text-textPrimary">Прозрачные данные</h3>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Рейтинг, отзывы, режим работы и локация доступны в единой карточке.</p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-surface">
                        <p className="text-xs uppercase tracking-[0.2em] text-secondary">Принцип 03</p>
                        <h3 className="mt-2 text-lg font-semibold text-textPrimary">Персонализация</h3>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Система учитывает предпочтения и поведение для более релевантной выдачи.</p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-surface">
                        <p className="text-xs uppercase tracking-[0.2em] text-secondary">Принцип 04</p>
                        <h3 className="mt-2 text-lg font-semibold text-textPrimary">Масштабируемость</h3>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Архитектура готова к расширению по городам, ролям и сценариям.</p>
                    </article>
                </section>

                <section className="stagger-grid grid gap-5 lg:grid-cols-[1.2fr,1fr]">
                    <article className="glass-surface rounded-2xl p-6 shadow-surface">
                        <h2 className="text-2xl font-semibold text-textPrimary">Технологический стек</h2>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <div className="rounded-xl border border-slate-200 bg-white p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-textSecondary">Frontend</p>
                                <p className="mt-2 text-sm font-medium text-textPrimary">Next.js, React, TypeScript, Tailwind CSS</p>
                            </div>
                            <div className="rounded-xl border border-slate-200 bg-white p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-textSecondary">Backend</p>
                                <p className="mt-2 text-sm font-medium text-textPrimary">Django, DRF, PostgreSQL/SQLite</p>
                            </div>
                            <div className="rounded-xl border border-slate-200 bg-white p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-textSecondary">Geo Stack</p>
                                <p className="mt-2 text-sm font-medium text-textPrimary">Leaflet, OpenStreetMap, геосортировка</p>
                            </div>
                            <div className="rounded-xl border border-slate-200 bg-white p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-textSecondary">Security</p>
                                <p className="mt-2 text-sm font-medium text-textPrimary">JWT, роли, throttling и модерация</p>
                            </div>
                        </div>
                    </article>

                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-surface">
                        <h2 className="text-2xl font-semibold text-textPrimary">Дорожная карта</h2>
                        <div className="mt-4 space-y-4">
                            <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-secondary">Этап A</p>
                                <p className="mt-1 text-sm font-medium text-textPrimary">Углубленная персонализация рекомендаций</p>
                            </div>
                            <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-secondary">Этап B</p>
                                <p className="mt-1 text-sm font-medium text-textPrimary">Публичные профили заведений и ответы владельцев</p>
                            </div>
                            <div className="rounded-xl bg-slate-50 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-secondary">Этап C</p>
                                <p className="mt-1 text-sm font-medium text-textPrimary">Расширенная аналитика для админ-панели</p>
                            </div>
                        </div>
                    </article>
                </section>
            </main>
        </div>
    );
}
