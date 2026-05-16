"use client";

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

interface ImageGalleryProps {
    images: string[];
    alt: string;
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const close = useCallback(() => setLightboxIndex(null), []);

    const prev = useCallback(() => {
        setLightboxIndex((i) => (i === null ? null : (i - 1 + images.length) % images.length));
    }, [images.length]);

    const next = useCallback(() => {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % images.length));
    }, [images.length]);

    useEffect(() => {
        if (lightboxIndex === null) return;

        function onKey(e: KeyboardEvent) {
            if (e.key === 'ArrowLeft') prev();
            else if (e.key === 'ArrowRight') next();
            else if (e.key === 'Escape') close();
        }

        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [lightboxIndex, prev, next, close]);

    const hero = images[0];
    const thumbs = images.slice(1, 3);

    return (
        <>
            <section className="grid gap-4 md:grid-cols-3">
                <button
                    type="button"
                    onClick={() => setLightboxIndex(0)}
                    className="relative h-72 overflow-hidden rounded-2xl md:col-span-2 md:h-[420px] cursor-zoom-in"
                >
                    <Image
                        src={hero}
                        alt={alt}
                        fill
                        className="object-cover transition duration-300 hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 66vw"
                        priority
                    />
                    <span className="absolute bottom-3 right-3 rounded-lg bg-black/50 px-2 py-1 text-xs text-white backdrop-blur-sm">
                        {images.length} фото
                    </span>
                </button>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
                    {thumbs.map((img, idx) => (
                        <button
                            key={img + idx.toString()}
                            type="button"
                            onClick={() => setLightboxIndex(idx + 1)}
                            className="relative h-36 overflow-hidden rounded-2xl cursor-zoom-in md:h-[202px]"
                        >
                            <Image
                                src={img}
                                alt={`${alt} фото ${idx + 2}`}
                                fill
                                className="object-cover transition duration-300 hover:scale-105"
                                sizes="(max-width: 768px) 100vw, 33vw"
                            />
                        </button>
                    ))}
                </div>
            </section>

            {lightboxIndex !== null ? (
                <div
                    className="fixed inset-0 z-[150] flex items-center justify-center bg-black/90 backdrop-blur-sm"
                    onClick={close}
                >
                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); prev(); }}
                        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25"
                        aria-label="Предыдущее"
                    >
                        ◀
                    </button>

                    <div
                        className="relative h-[80vh] w-[90vw] max-w-5xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={images[lightboxIndex]}
                            alt={`${alt} ${lightboxIndex + 1}`}
                            fill
                            className="object-contain"
                            sizes="90vw"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); next(); }}
                        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/25"
                        aria-label="Следующее"
                    >
                        ▶
                    </button>

                    <button
                        type="button"
                        onClick={close}
                        className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/25"
                        aria-label="Закрыть"
                    >
                        ✕
                    </button>

                    <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/60">
                        {lightboxIndex + 1} / {images.length}
                    </p>
                </div>
            ) : null}
        </>
    );
}
