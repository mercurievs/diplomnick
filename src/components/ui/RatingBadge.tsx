import { formatRating } from '@/lib/utils';

interface RatingBadgeProps {
    rating: number;
    reviewCount?: number;
}

export function RatingBadge({ rating, reviewCount }: RatingBadgeProps) {
    return (
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary px-3 py-1 text-xs font-medium text-white shadow-card">
            <span>★ {formatRating(rating)}</span>
            {typeof reviewCount === 'number' ? <span className="text-white/75">({reviewCount})</span> : null}
        </div>
    );
}
