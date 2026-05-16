interface SectionTitleProps {
    title: string;
    subtitle?: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
    return (
        <div className="space-y-3 animate-fadeInUp">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                Раздел
            </div>
            <h2 className="text-gradient text-3xl leading-tight font-semibold tracking-tight md:text-4xl">{title}</h2>
            {subtitle ? <p className="max-w-2xl text-sm leading-7 text-textSecondary sm:text-base">{subtitle}</p> : null}
        </div>
    );
}
