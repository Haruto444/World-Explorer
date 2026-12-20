import { Head, Link, router } from '@inertiajs/react';
import { useRef, useState } from 'react';
import AppLayout from '../../Components/AppLayout';
import CountryCard from '../../Components/CountryCard';
import Pagination from '../../Components/Pagination';
import { groupByRegion } from '../../lib/regions';
import { SAMPLE_COUNTRIES } from '../../lib/sampleCountries';

const primaryButton =
    'inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-bold text-cream transition-colors hover:bg-steel';

function Message({ title, children, action }) {
    return (
        <div className="rounded-2xl border border-sand bg-white/60 p-8">
            <h3 className="text-xl font-extrabold text-ink">{title}</h3>
            <p className="mt-2 max-w-prose text-steel">{children}</p>
            {action}
        </div>
    );
}

export default function Index({ countries = [], pagination }) {
    const [loading, setLoading] = useState(false);
    const journeyRef = useRef(null);

    const { current_page = 1, last_page = 0, total = 0, per_page = 25 } = pagination ?? {};

    // While building the UI without a working API key, `npm run dev` shows sample data.
    const usingSample = import.meta.env.DEV && countries.length === 0 && current_page === 1;
    const shown = usingSample ? SAMPLE_COUNTRIES : countries;
    const pageOutOfRange = last_page > 0 && current_page > last_page;
    const stops = groupByRegion(shown);

    const onVisit = {
        start: () => setLoading(true),
        finish: () => setLoading(false),
        success: () => {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            journeyRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        },
    };

    return (
        <>
            <Head title="One world, many nations" />

            {/* Chapter 1: introduction */}
            <section className="bg-sand/40">
                <div className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
                    <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-ink sm:text-5xl">
                        One world, many nations
                    </h1>

                    <p className="mt-5 max-w-xl text-lg text-steel">
                        Take a trip around the globe, one region at a time. At each stop you will meet the countries
                        there, with their flags, capitals and populations.
                    </p>

                    {total > 0 && (
                        <p className="mt-3 text-steel">
                            {total.toLocaleString()} countries and territories, {per_page} to a page.
                        </p>
                    )}

                    <a href="#journey" className={`${primaryButton} mt-8`}>
                        Start exploring
                    </a>
                </div>
            </section>

            {/* Chapter 2: the continents */}
            <section
                id="journey"
                ref={journeyRef}
                aria-labelledby="journey-title"
                className="mx-auto max-w-5xl scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20"
            >
                <h2 id="journey-title" className="text-3xl font-extrabold text-ink sm:text-4xl">
                    Discover the continents
                </h2>
                <p className="mt-3 max-w-xl text-steel">
                    Countries are grouped by region and follow the route of the trip. Regions with no countries on
                    this page are skipped, so turn the page to keep travelling.
                </p>

                <div
                    className={`mt-12 space-y-16 transition-opacity ${loading ? 'opacity-50' : 'opacity-100'}`}
                    aria-busy={loading}
                >
                    {usingSample && (
                        <p className="rounded-xl border border-sage bg-sage/20 px-4 py-3 text-sm font-semibold text-ink" role="status">
                            Showing sample data because the countries API did not respond. Check the API key in .env to
                            see live data.
                        </p>
                    )}

                    {pageOutOfRange && (
                        <Message
                            title="That page does not exist"
                            action={
                                <Link href="/countries" className={`${primaryButton} mt-6`}>
                                    Back to page 1
                                </Link>
                            }
                        >
                            The trip has fewer stops than that. Go back to the start and travel from there.
                        </Message>
                    )}

                    {!pageOutOfRange && stops.length === 0 && (
                        <Message
                            title="Countries did not load"
                            action={
                                <button type="button" onClick={() => router.reload()} className={`${primaryButton} mt-6`}>
                                    Try again
                                </button>
                            }
                        >
                            The countries service did not respond, and there is no saved copy of this page yet. Check
                            your internet connection, then try again.
                        </Message>
                    )}

                    {!pageOutOfRange &&
                        stops.map(({ stop, countries: group }) => (
                            <section key={stop.key} aria-labelledby={`stop-${stop.key}`}>
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                                    <div className="max-w-2xl">
                                        <p className="text-sm font-bold text-steel">{stop.arrival}</p>
                                        <h3 id={`stop-${stop.key}`} className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl">
                                            {stop.name}
                                        </h3>
                                        <p className="mt-2 text-steel">{stop.blurb}</p>
                                    </div>

                                    <p className="w-fit shrink-0 rounded-full bg-sage/25 px-3 py-1 text-sm font-bold text-ink">
                                        {group.length} {group.length === 1 ? 'country' : 'countries'}
                                    </p>
                                </div>

                                <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                    {group.map((country, i) => (
                                        <li key={country.codes?.alpha_2 || country.names?.common || `${stop.key}-${i}`}>
                                            <CountryCard country={country} />
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                </div>

                <Pagination current={current_page} last={last_page} onVisit={onVisit} />
            </section>
        </>
    );
}

Index.layout = (page) => <AppLayout>{page}</AppLayout>;
