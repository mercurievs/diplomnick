"use client";

import { Restaurant } from '@/types/restaurant';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { MapClient } from '@/components/map/MapClient';

interface MapSectionProps {
    restaurants: Restaurant[];
    title?: string;
}

export function MapSection({ restaurants, title = 'Интерактивная карта заведений' }: MapSectionProps) {
    return (
        <section id="map" className="space-y-6">
            <SectionTitle
                title={title}
                subtitle="Исследуйте все заведения Нарына на карте, открывайте карточки и переходите к подробной информации."
            />
            <div className="glass-surface rounded-2xl p-3 sm:p-4">
                <MapClient restaurants={restaurants} />
            </div>
        </section>
    );
}
