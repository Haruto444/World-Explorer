import { Link, usePage } from '@inertiajs/react';

function Mark() {
    return (
        <svg viewBox="0 0 32 32" className="h-7 w-7 text-sand" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <circle cx="16" cy="16" r="13" />
            <ellipse cx="16" cy="16" rx="5.5" ry="13" />
            <path d="M3.5 16h25" />
        </svg>
    );
}

export default function AppLayout({ children }) {
    const { url } = usePage();
    const onExplore = url.startsWith('/countries');

    return (
        <div className="flex min-h-screen flex-col">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:font-semibold focus:text-cream"
            >
                Skip to content
            </a>

            <header className="sticky top-0 z-40 bg-ink text-cream">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
                    <Link href="/countries" className="flex items-center gap-3 text-xl font-extrabold">
                        <Mark />
                        World Explorer
                    </Link>

                    {/* Add Favorites and Log in links here once those pages exist. */}
                    <nav aria-label="Main" className="flex items-center gap-6 text-sm font-bold">
                        <Link
                            href="/countries"
                            aria-current={onExplore ? 'page' : undefined}
                            className={`border-b-2 py-1 transition-colors ${
                                onExplore ? 'border-sand text-cream' : 'border-transparent text-cream/70 hover:text-cream'
                            }`}
                        >
                            Explore
                        </Link>
                    </nav>
                </div>
            </header>

            <div id="main" className="flex-1">
                {children}
            </div>

            <footer className="border-t border-sand">
                <div className="mx-auto flex max-w-5xl flex-col gap-1 px-5 py-8 text-sm text-steel sm:flex-row sm:justify-between sm:px-8">
                    <p>Country data comes from the REST Countries API.</p>
                    <p>World Explorer, IT 110 final project.</p>
                </div>
            </footer>
        </div>
    );
}
