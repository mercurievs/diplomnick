import Link from 'next/link';

export default function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center px-4">
            <div className="max-w-md space-y-4 rounded-2xl bg-surface p-8 text-center shadow-surface">
                <h1 className="text-2xl font-semibold text-textPrimary">Заведение не найдено</h1>
                <p className="text-textSecondary">Возможно, страница была перемещена или ссылка устарела.</p>
                <Link
                    href="/"
                    className="inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-medium text-white transition hover:bg-secondary"
                >
                    Вернуться в каталог
                </Link>
            </div>
        </main>
    );
}
