import { Skeleton } from '@/components/ui/Skeleton';

export default function Loading() {
    return (
        <main className="mx-auto max-w-7xl space-y-6 px-4 py-12 sm:px-6 lg:px-8">
            <Skeleton className="h-10 w-56" />
            <Skeleton className="h-[360px] w-full" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, index) => (
                    <Skeleton key={index.toString()} className="h-72 w-full" />
                ))}
            </div>
        </main>
    );
}
