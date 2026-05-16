import type { Metadata } from 'next';
import { Manrope, Playfair_Display } from 'next/font/google';
import '@/app/globals.css';
import { AppProviders } from '@/components/providers/AppProviders';

const manrope = Manrope({
    subsets: ['latin', 'cyrillic'],
    variable: '--font-sans',
    display: 'swap',
});

const playfair = Playfair_Display({
    subsets: ['latin', 'cyrillic'],
    variable: '--font-display',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Naryn Eats — Интерактивный каталог кафе и ресторанов',
    description: 'Премиальная веб-платформа для поиска и просмотра кафе и ресторанов города Нарын.'
};

export default function RootLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="ru">
            <body className={`${manrope.variable} ${playfair.variable}`}>
                <AppProviders>{children}</AppProviders>
            </body>
        </html>
    );
}
