import type { Metadata } from 'next';
import '@/app/globals.css';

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
            <body>{children}</body>
        </html>
    );
}
