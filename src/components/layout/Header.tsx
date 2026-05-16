"use client";

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { canAccessAdminPanel, canAccessAnalytics, canAccessModeration, canManageUsers } from '@/lib/roles';

const NAV_LINKS = [
    { href: '/catalog', label: 'Каталог' },
    { href: '/discover', label: 'Подборки' },
    { href: '/map', label: 'Карта' },
    { href: '/about', label: 'О проекте' },
    { href: '/contact', label: 'Контакты' },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const { user, logout } = useAuth();
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        handleScroll();
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close on outside click
    useEffect(() => {
        if (!mobileOpen) return;
        function handleClick(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setMobileOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [mobileOpen]);

    // Close on route change (escape key)
    useEffect(() => {
        function onKey(e: KeyboardEvent) { if (e.key === 'Escape') setMobileOpen(false); }
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    const navLinkCls = 'relative rounded-xl px-3 py-1.5 transition-colors hover:text-secondary hover:bg-white/70';

    return (
        <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'border-b border-slate-200/60 bg-white/82 backdrop-blur-xl' : 'bg-transparent'}`}>
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" className="group brand-pill inline-flex items-center gap-3 rounded-2xl px-3 py-2 text-lg font-semibold tracking-tight text-primary transition duration-300 hover:-translate-y-0.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-bold text-white transition duration-300 group-hover:scale-105">
                        NE
                    </span>
                    <span className="transition-colors group-hover:text-secondary">Naryn Eats</span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden items-center gap-3 text-sm text-textSecondary md:flex">
                    {NAV_LINKS.map(({ href, label }) => (
                        <Link key={href} href={href} className={navLinkCls}>{label}</Link>
                    ))}
                    {user ? (
                        <>
                            <Link href="/favorites" className={navLinkCls}>Избранное</Link>
                            <Link href="/compare" className={navLinkCls}>Сравнение</Link>
                            <Link href="/profile" className={navLinkCls}>Профиль</Link>
                        </>
                    ) : null}
                    {canAccessAdminPanel(user) ? (
                        <>
                            {canAccessModeration(user) ? <Link href="/admin/reviews" className={navLinkCls}>Модерация</Link> : null}
                            {canAccessAnalytics(user) ? <Link href="/admin/analytics" className={navLinkCls}>Аналитика</Link> : null}
                            {canManageUsers(user) ? <Link href="/admin/users" className={navLinkCls}>Аккаунты</Link> : null}
                        </>
                    ) : null}
                </nav>

                <div className="flex items-center gap-2">
                    {/* Desktop auth */}
                    <div className="hidden items-center gap-2 md:flex">
                        {user ? (
                            <>
                                <span className="brand-pill hidden rounded-xl px-3 py-2 text-sm text-textPrimary sm:inline-flex">
                                    {user.username}
                                </span>
                                <button
                                    type="button"
                                    onClick={logout}
                                    className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-textPrimary shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-slate-50"
                                >
                                    Выйти
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-textPrimary shadow-card transition duration-300 hover:-translate-y-0.5 hover:bg-slate-50">
                                    Войти
                                </Link>
                                <Link href="/register" className="rounded-xl bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-medium text-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-cardHover">
                                    Регистрация
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Burger button (mobile only) */}
                    <button
                        type="button"
                        aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
                        aria-expanded={mobileOpen}
                        onClick={() => setMobileOpen((v) => !v)}
                        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white transition hover:bg-slate-50 md:hidden"
                    >
                        <span className={`block h-0.5 w-5 bg-textPrimary transition-all duration-300 ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`} />
                        <span className={`block h-0.5 w-5 bg-textPrimary transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
                        <span className={`block h-0.5 w-5 bg-textPrimary transition-all duration-300 ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Mobile drawer */}
            {mobileOpen ? (
                <div ref={menuRef} className="border-t border-slate-200/70 bg-white/95 px-4 pb-6 pt-4 backdrop-blur-xl md:hidden">
                    <nav className="flex flex-col gap-1 text-sm text-textSecondary">
                        {NAV_LINKS.map(({ href, label }) => (
                            <Link key={href} href={href} onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:text-secondary">
                                {label}
                            </Link>
                        ))}
                        {user ? (
                            <>
                                <Link href="/favorites" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:text-secondary">Избранное</Link>
                                <Link href="/compare" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:text-secondary">Сравнение</Link>
                                <Link href="/profile" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:text-secondary">Профиль</Link>
                            </>
                        ) : null}
                        {canAccessAdminPanel(user) ? (
                            <>
                                {canAccessModeration(user) ? <Link href="/admin/reviews" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:text-secondary">Модерация</Link> : null}
                                {canAccessAnalytics(user) ? <Link href="/admin/analytics" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:text-secondary">Аналитика</Link> : null}
                                {canManageUsers(user) ? <Link href="/admin/users" onClick={() => setMobileOpen(false)} className="rounded-xl px-3 py-2 transition hover:bg-slate-50 hover:text-secondary">Аккаунты</Link> : null}
                            </>
                        ) : null}

                        <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
                            {user ? (
                                <>
                                    <p className="px-3 text-xs text-textSecondary">{user.username}</p>
                                    <button
                                        type="button"
                                        onClick={() => { logout(); setMobileOpen(false); }}
                                        className="rounded-xl border border-slate-200 px-3 py-2 text-left text-sm font-medium text-rose-600 transition hover:bg-rose-50"
                                    >
                                        Выйти
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link href="/login" onClick={() => setMobileOpen(false)} className="rounded-xl border border-slate-200 px-3 py-2 text-center text-sm font-medium text-textPrimary transition hover:bg-slate-50">
                                        Войти
                                    </Link>
                                    <Link href="/register" onClick={() => setMobileOpen(false)} className="rounded-xl bg-primary px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-secondary">
                                        Регистрация
                                    </Link>
                                </>
                            )}
                        </div>
                    </nav>
                </div>
            ) : null}
        </header>
    );
}
