import { Head } from '@inertiajs/react';

export default function ComingSoon() {
    return (
        <>
            <Head title="Coming Soon" />
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#FDFDFC] px-6 text-center text-[#1b1b18] dark:bg-[#0a0a0a] dark:text-[#EDEDEC]">
                <p className="mb-4 text-sm font-medium tracking-[0.3em] text-[#706f6c] uppercase dark:text-[#A1A09A]">
                    Shade Design
                </p>
                <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
                    Coming Soon
                </h1>
                <p className="mt-6 max-w-md text-base text-[#706f6c] dark:text-[#A1A09A]">
                    We&apos;re working on something new. Please check back
                    shortly.
                </p>
            </main>
        </>
    );
}
