interface HeroSectionProps {
    query: string;
    onQueryChange: (value: string) => void;
}

export function HeroSection({ query, onQueryChange }: HeroSectionProps) {
    return (
        <section className="relative flex min-h-[88vh] items-center overflow-hidden">
            <div className="hero-mesh absolute inset-0" />
            <div className="pointer-events-none absolute -left-12 top-20 h-56 w-56 rounded-full bg-secondary/30 blur-3xl animate-glowPulse" />
            <div className="pointer-events-none absolute -right-8 bottom-12 h-64 w-64 rounded-full bg-accent/30 blur-3xl animate-float" />
            <svg aria-hidden="true" className="pointer-events-none absolute right-6 top-12 h-40 w-64 opacity-35" viewBox="0 0 260 150" fill="none">
                <path d="M12 118C48 90 74 82 110 92C146 102 172 90 210 70C228 60 240 56 248 58" stroke="rgba(186,230,253,0.8)" strokeWidth="2" />
                <path d="M20 132C58 102 88 98 124 108C162 118 186 106 224 86" stroke="rgba(245,158,11,0.7)" strokeWidth="1.8" />
            </svg>
            <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
                <div className="max-w-3xl animate-fadeInUp space-y-6">
                    <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/90 backdrop-blur-sm">
                        Интерактивный каталог кафе и ресторанов Нарына
                    </p>
                    <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                        Открывайте лучшие места Нарына в одном премиальном каталоге
                    </h1>
                    <p className="max-w-2xl text-base text-white/80 sm:text-lg">
                        Поиск по названию, кухне и адресу. Актуальные рейтинги, карточки заведений и удобная карта города.
                    </p>
                    <div className="glass-surface rounded-2xl p-2 shadow-card animate-scaleIn">
                        <div className="flex h-12 items-center gap-3 rounded-xl bg-white px-4">
                            <span className="text-base text-textSecondary">⌕</span>
                            <input
                                value={query}
                                onChange={(event) => onQueryChange(event.target.value)}
                                className="h-full w-full bg-transparent text-sm text-textPrimary outline-none ring-secondary transition focus:ring-0"
                                placeholder="Поиск по названию, кухне или адресу..."
                                aria-label="Поиск заведений"
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-3 text-sm text-white/90">
                        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">18+ заведений</span>
                        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">Реальные фото</span>
                        <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur-sm">Умные фильтры</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
