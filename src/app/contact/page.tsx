import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { SectionTitle } from '@/components/ui/SectionTitle';

export default function ContactPage() {
    return (
        <div className="page-enter">
            <Header />
            <main className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
                <SectionTitle
                    title="Контакты"
                    subtitle="Свяжитесь с командой проекта для сотрудничества, обратной связи или предложений по развитию платформы."
                />

                <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-7 text-white shadow-card md:p-10">
                    <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-cyan-300/20 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-28 left-8 h-64 w-64 rounded-full bg-fuchsia-300/20 blur-3xl" />
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute right-8 top-3 h-32 w-56 opacity-40"
                        viewBox="0 0 220 120"
                        fill="none"
                    >
                        <rect x="8" y="24" width="180" height="72" rx="14" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.8" />
                        <path d="M24 36L98 72L172 36" stroke="rgba(248, 250, 252, 0.7)" strokeWidth="1.8" />
                    </svg>
                    <svg
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-8 bottom-2 h-36 w-56 opacity-35"
                        viewBox="0 0 220 120"
                        fill="none"
                    >
                        <circle cx="54" cy="60" r="30" stroke="rgba(244, 114, 182, 0.5)" strokeWidth="1.8" />
                        <circle cx="118" cy="60" r="30" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.8" />
                        <circle cx="182" cy="60" r="30" stroke="rgba(245, 158, 11, 0.5)" strokeWidth="1.8" />
                    </svg>

                    <div className="relative grid gap-6 lg:grid-cols-[1.2fr,1fr]">
                        <div>
                            <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/80">
                                Let us connect
                            </p>
                            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Открыты к сотрудничеству и обратной связи</h2>
                            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                                Пишите, если хотите предложить улучшения платформы, подключить заведение, обсудить партнерство или
                                получить консультацию по функционалу для вашей команды.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                            <a href="mailto:team@naryn-eats.kg" className="rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/15">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Email</p>
                                <p className="mt-2 text-sm font-semibold">team@naryn-eats.kg</p>
                            </a>
                            <a href="tel:+996700000000" className="rounded-2xl border border-white/15 bg-white/10 p-4 transition hover:bg-white/15">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Телефон</p>
                                <p className="mt-2 text-sm font-semibold">+996 700 000 000</p>
                            </a>
                            <article className="rounded-2xl border border-white/15 bg-white/10 p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/60">Локация</p>
                                <p className="mt-2 text-sm font-semibold">г. Нарын, Кыргызская Республика</p>
                            </article>
                        </div>
                    </div>
                </section>

                <section className="stagger-grid grid gap-5 lg:grid-cols-2">
                    <article className="glass-surface rounded-2xl p-6 shadow-surface">
                        <h2 className="text-2xl font-semibold text-textPrimary">Каналы связи</h2>
                        <div className="mt-4 space-y-3">
                            <a href="mailto:team@naryn-eats.kg" className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:bg-slate-50">
                                <span className="text-sm font-medium text-textPrimary">Почта команды</span>
                                <span className="text-xs text-textSecondary">Ответ в течение 24 часов</span>
                            </a>
                            <a href="tel:+996700000000" className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:bg-slate-50">
                                <span className="text-sm font-medium text-textPrimary">Телефон</span>
                                <span className="text-xs text-textSecondary">Пн-Пт, 10:00-19:00</span>
                            </a>
                            <Link href="/map" className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 transition hover:bg-slate-50">
                                <span className="text-sm font-medium text-textPrimary">Открыть карту заведений</span>
                                <span className="text-xs text-secondary">Перейти</span>
                            </Link>
                        </div>
                    </article>

                    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-surface">
                        <h2 className="text-2xl font-semibold text-textPrimary">Быстрые переходы</h2>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <Link href="/catalog" className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-secondary">
                                Каталог
                            </Link>
                            <Link href="/discover" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-textPrimary transition hover:bg-slate-50">
                                Подборки
                            </Link>
                            <Link href="/favorites" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-textPrimary transition hover:bg-slate-50">
                                Избранное
                            </Link>
                            <Link href="/about" className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-textPrimary transition hover:bg-slate-50">
                                О проекте
                            </Link>
                        </div>
                    </article>
                </section>

                <section className="stagger-grid grid gap-5 md:grid-cols-3">
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-surface">
                        <p className="text-xs uppercase tracking-[0.2em] text-secondary">FAQ 01</p>
                        <h3 className="mt-2 text-lg font-semibold text-textPrimary">Как предложить новую фичу?</h3>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Отправьте идею на почту с пометкой Feature Request и коротким сценарием использования.</p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-surface">
                        <p className="text-xs uppercase tracking-[0.2em] text-secondary">FAQ 02</p>
                        <h3 className="mt-2 text-lg font-semibold text-textPrimary">Как подключить заведение?</h3>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Напишите на team@naryn-eats.kg, мы запросим данные и предложим формат карточки.</p>
                    </article>
                    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-surface">
                        <p className="text-xs uppercase tracking-[0.2em] text-secondary">FAQ 03</p>
                        <h3 className="mt-2 text-lg font-semibold text-textPrimary">Срок ответа команды</h3>
                        <p className="mt-2 text-sm leading-6 text-textSecondary">Обычно отвечаем в течение одного рабочего дня, по партнерствам до двух дней.</p>
                    </article>
                </section>
            </main>

            <div className="contact-sticky-cta float-in fixed inset-x-3 bottom-4 z-40 rounded-2xl px-3 py-3 text-white shadow-card md:hidden">
                <p className="text-center text-xs uppercase tracking-[0.2em] text-white/65">Связаться быстро</p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                    <a
                        href="tel:+996700000000"
                        className="inline-flex h-10 items-center justify-center rounded-xl bg-amber-400 text-sm font-semibold text-slate-900 transition hover:bg-amber-300"
                    >
                        Позвонить
                    </a>
                    <a
                        href="mailto:team@naryn-eats.kg"
                        className="inline-flex h-10 items-center justify-center rounded-xl border border-white/20 text-sm font-semibold transition hover:bg-white/10"
                    >
                        Написать
                    </a>
                </div>
            </div>
        </div>
    );
}
