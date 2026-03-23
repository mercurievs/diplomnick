"use client";

import Link from 'next/link';
import { useEffect, useState } from 'react';

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'border-b border-slate-200/70 bg-white/75 backdrop-blur-xl' : 'bg-transparent'
                }`}
        >
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="group inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-primary">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-white transition duration-300 group-hover:scale-105 group-hover:bg-secondary">
                        NE
                    </span>
                    <span className="transition-colors group-hover:text-secondary">Naryn Eats</span>
                </Link>
                <nav className="hidden items-center gap-8 text-sm text-textSecondary md:flex">
                    <a href="#catalog" className="relative transition-colors hover:text-secondary after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full">
                        Каталог
                    </a>
                    <a href="#map" className="relative transition-colors hover:text-secondary after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full">
                        Карта
                    </a>
                    <a href="#about" className="relative transition-colors hover:text-secondary after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full">
                        О проекте
                    </a>
                </nav>
                <button className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-secondary hover:shadow-cardHover">
                    Вход / Регистрация
                </button>
            </div>
        </header>
    );
}
