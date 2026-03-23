interface SectionTitleProps {
    title: string;
    subtitle?: string;
}

export function SectionTitle({ title, subtitle }: SectionTitleProps) {
    return (
        <div className="space-y-2 animate-fadeInUp">
            <h2 className="text-gradient text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
            {subtitle ? <p className="max-w-2xl text-textSecondary">{subtitle}</p> : null}
        </div>
    );
}
