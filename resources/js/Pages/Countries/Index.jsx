import { useMemo, useState } from 'react';
import { router, usePage } from '@inertiajs/react';

const SAMPLE_COUNTRIES = [
    { code: 'JP', name: 'Japan', capital: 'Tokyo', region: 'Asia', population: 123294513, flag: '🇯🇵' },
    { code: 'FR', name: 'France', capital: 'Paris', region: 'Europe', population: 68100000, flag: '🇫🇷' },
    { code: 'PH', name: 'Philippines', capital: 'Manila', region: 'Asia', population: 117337368, flag: '🇵🇭' },
    { code: 'IT', name: 'Italy', capital: 'Rome', region: 'Europe', population: 58870762, flag: '🇮🇹' },
    { code: 'BR', name: 'Brazil', capital: 'Brasília', region: 'Americas', population: 211998573, flag: '🇧🇷' },
    { code: 'CA', name: 'Canada', capital: 'Ottawa', region: 'Americas', population: 40126723, flag: '🇨🇦' },
    { code: 'EG', name: 'Egypt', capital: 'Cairo', region: 'Africa', population: 114535772, flag: '🇪🇬' },
    { code: 'KE', name: 'Kenya', capital: 'Nairobi', region: 'Africa', population: 55100586, flag: '🇰🇪' },
    { code: 'AU', name: 'Australia', capital: 'Canberra', region: 'Oceania', population: 26439111, flag: '🇦🇺' },
    { code: 'NZ', name: 'New Zealand', capital: 'Wellington', region: 'Oceania', population: 5228100, flag: '🇳🇿' },
    { code: 'KR', name: 'South Korea', capital: 'Seoul', region: 'Asia', population: 51784059, flag: '🇰🇷' },
    { code: 'ES', name: 'Spain', capital: 'Madrid', region: 'Europe', population: 48592909, flag: '🇪🇸' },
];

// Converts the API's country shape into the simpler shape used by the cards.
function normalizeCountry(country) {
    return {
        code: country.codes?.alpha_2 || country.cca2 || country.cca3 || country.names?.common,
        name: country.names?.common || country.name?.common || country.name || 'Unknown country',
        capital: country.capitals?.[0]?.name || country.capital?.[0] || 'Not listed',
        region: country.region || 'Other',
        population: Number(country.population || 0),
        flag: country.flag?.emoji || country.flag?.emoji_unicode || country.flag?.url_png || country.flag?.url || '🌍',
        flagImage: country.flag?.url_png || country.flags?.png || country.flags?.svg || null,
    };
}

export default function Index({ countries = [], pagination = {} }) {
    const [search, setSearch] = useState('');
    const [activeRegion, setActiveRegion] = useState('All');

    // `auth` and `favoriteIds` are shared by HandleInertiaRequests (see INSTALL.md).
    const { auth, favoriteIds = {} } = usePage().props;
    const isLoggedIn = Boolean(auth?.user);
    const [pendingCode, setPendingCode] = useState(null);

    // Heart button: add if not saved, remove if already saved.
    const toggleFavorite = (country) => {
        if (!isLoggedIn) {
            router.visit('/login');
            return;
        }

        const favoriteId = favoriteIds[country.code];
        setPendingCode(country.code);

        if (favoriteId) {
            router.delete(`/favorites/${favoriteId}`, {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => setPendingCode(null),
            });
            return;
        }

        router.post(
            '/favorites',
            {
                country_code: country.code,
                country_name: country.name,
                region: country.region,
                capital: country.capital === 'Not listed' ? null : country.capital,
                population: country.population || null,
                flag_url: country.flagImage || null,
                flag_emoji: country.flag && country.flag.length <= 16 && !country.flag.startsWith('http') ? country.flag : null,
            },
            {
                preserveScroll: true,
                preserveState: true,
                onFinish: () => setPendingCode(null),
            }
        );
    };

    // Show sample cards while the API is unavailable or returns an empty list.
    const hasApiCountries = Array.isArray(countries) && countries.length > 0;
    const displayedCountries = useMemo(
        () => (hasApiCountries ? countries.map(normalizeCountry) : SAMPLE_COUNTRIES),
        [hasApiCountries, countries]
    );

    const regions = ['All', 'Africa', 'Americas', 'Asia', 'Europe', 'Oceania'];

    const filteredCountries = displayedCountries.filter((country) => {
        const matchesSearch =
            country.name.toLowerCase().includes(search.toLowerCase()) ||
            country.capital.toLowerCase().includes(search.toLowerCase());
        const matchesRegion = activeRegion === 'All' || country.region === activeRegion;
        return matchesSearch && matchesRegion;
    });

    const goToPage = (page) => {
        if (!hasApiCountries || !pagination?.last_page) return;
        router.get('/countries', { page }, {
            preserveScroll: false,
            preserveState: false,
        });
    };

    const formatPopulation = (population) =>
        population ? population.toLocaleString() : 'Not available';

    return (
        <main className="min-h-screen bg-[#0D1B2A] text-[#F4F1DE]">
            <header className="border-b border-[#415A77]/40 bg-[#0D1B2A]/95">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
                    <a href="/countries" className="text-lg font-extrabold tracking-[0.18em] text-[#F4F1DE]">
                        WORLD<span className="text-[#778D7A]">.</span>EXPLORER
                    </a>
                    <nav className="hidden items-center gap-7 text-sm text-[#D4C4A8] sm:flex">
                        <a href="/countries" className="transition hover:text-[#F4F1DE]">Countries</a>
                        <a href="#discover" className="transition hover:text-[#F4F1DE]">Discover</a>
                        <a href="/favorites" className="transition hover:text-[#F4F1DE]">Favorites</a>
                        {isLoggedIn ? (
                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                className="transition hover:text-[#F4F1DE]"
                            >
                                Log out
                            </button>
                        ) : (
                            <a href="/login" className="transition hover:text-[#F4F1DE]">Log in</a>
                        )}
                    </nav>
                    <span className="rounded-full border border-[#778D7A]/60 px-3 py-1 text-xs font-semibold tracking-wide text-[#D4C4A8]">
                        EXPLORE THE WORLD
                    </span>
                </div>
            </header>

            <section className="mx-auto max-w-7xl px-5 pb-8 pt-14 sm:px-8 sm:pt-20" id="discover">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#778D7A]">
                    Your journey starts here
                </p>
                <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
                            Discover the world,
                            <span className="block text-[#D4C4A8]">one country at a time.</span>
                        </h1>
                        <p className="mt-5 max-w-2xl text-base leading-7 text-[#D4C4A8]/85 sm:text-lg">
                            Explore places, learn about cultures, and find inspiration for your next adventure.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-[#415A77]/50 bg-[#1B263B] px-5 py-4">
                        <p className="text-xs uppercase tracking-widest text-[#D4C4A8]">Countries to explore</p>
                        <p className="mt-1 text-3xl font-bold">{displayedCountries.length}</p>
                    </div>
                </div>
            </section>

            <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
                <div className="rounded-3xl border border-[#415A77]/50 bg-[#1B263B] p-5 shadow-2xl shadow-black/10 sm:p-7">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <h2 className="text-2xl font-bold">Explore countries</h2>
                            <p className="mt-1 text-sm text-[#D4C4A8]/80">
                                Search by country or capital, or browse by region.
                            </p>
                        </div>
                        <label className="block w-full lg:max-w-sm">
                            <span className="sr-only">Search countries</span>
                            <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#D4C4A8]">
                                Search
                            </span>
                            <div className="flex items-center gap-3 rounded-xl border border-[#415A77] bg-[#0D1B2A] px-4 py-3 focus-within:border-[#778D7A]">
                                <span aria-hidden="true" className="text-[#778D7A]">⌕</span>
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Search a country or capital..."
                                    className="w-full bg-transparent text-sm text-[#F4F1DE] outline-none placeholder:text-[#D4C4A8]/50"
                                />
                            </div>
                        </label>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2" aria-label="Filter by region">
                        {regions.map((region) => (
                            <button
                                key={region}
                                type="button"
                                onClick={() => setActiveRegion(region)}
                                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                                    activeRegion === region
                                        ? 'bg-[#778D7A] text-[#0D1B2A]'
                                        : 'border border-[#415A77] text-[#D4C4A8] hover:border-[#778D7A] hover:text-[#F4F1DE]'
                                }`}
                            >
                                {region}
                            </button>
                        ))}
                    </div>

                    <div className="mt-8 flex items-center justify-between border-b border-[#415A77]/50 pb-4">
                        <h3 className="font-semibold text-[#F4F1DE]">Countries</h3>
                        <p className="text-xs text-[#D4C4A8]/75">
                            Showing {filteredCountries.length} {filteredCountries.length === 1 ? 'result' : 'results'}
                        </p>
                    </div>

                    {filteredCountries.length > 0 ? (
                        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {filteredCountries.map((country) => (
                                <article
                                    key={country.code || country.name}
                                    className="group overflow-hidden rounded-2xl border border-[#415A77]/60 bg-[#0D1B2A] transition duration-200 hover:-translate-y-1 hover:border-[#778D7A]"
                                >
                                    <div className="relative flex h-36 items-center justify-center border-b border-[#415A77]/40 bg-gradient-to-br from-[#1B263B] to-[#415A77]/60">
                                        <button
                                            type="button"
                                            onClick={() => toggleFavorite(country)}
                                            disabled={pendingCode === country.code}
                                            aria-label={
                                                favoriteIds[country.code]
                                                    ? `Remove ${country.name} from favorites`
                                                    : `Add ${country.name} to favorites`
                                            }
                                            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#415A77] bg-[#0D1B2A]/80 text-lg transition hover:border-[#778D7A] disabled:opacity-60"
                                        >
                                            {favoriteIds[country.code] ? '❤️' : '🤍'}
                                        </button>
                                        {country.flagImage ? (
                                            <img
                                                src={country.flagImage}
                                                alt={`Flag of ${country.name}`}
                                                className="max-h-24 max-w-[70%] rounded-md object-contain shadow-lg"
                                            />
                                        ) : (
                                            <span className="text-7xl" role="img" aria-label={`Flag of ${country.name}`}>
                                                {country.flag}
                                            </span>
                                        )}
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h4 className="text-xl font-bold group-hover:text-[#D4C4A8]">{country.name}</h4>
                                                <p className="mt-1 text-sm text-[#778D7A]">{country.region}</p>
                                            </div>
                                            <span className="rounded-lg border border-[#415A77] px-2 py-1 text-xs font-semibold text-[#D4C4A8]">
                                                {country.code}
                                            </span>
                                        </div>
                                        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#415A77]/40 pt-4">
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#778D7A]">Capital</p>
                                                <p className="mt-1 text-sm text-[#F4F1DE]">{country.capital}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#778D7A]">Population</p>
                                                <p className="mt-1 text-sm text-[#F4F1DE]">{formatPopulation(country.population)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="mt-8 rounded-2xl border border-dashed border-[#415A77] px-5 py-12 text-center">
                            <p className="text-3xl">🌍</p>
                            <h4 className="mt-3 text-lg font-semibold">No countries found</h4>
                            <p className="mt-1 text-sm text-[#D4C4A8]/75">Try another search or choose a different region.</p>
                            <button
                                type="button"
                                onClick={() => { setSearch(''); setActiveRegion('All'); }}
                                className="mt-5 rounded-full bg-[#778D7A] px-5 py-2 text-sm font-bold text-[#0D1B2A] hover:bg-[#91A493]"
                            >
                                Clear filters
                            </button>
                        </div>
                    )}

                    {hasApiCountries && pagination?.last_page > 1 && (
                        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#415A77]/50 pt-6 sm:flex-row">
                            <p className="text-sm text-[#D4C4A8]/80">
                                Page {pagination.current_page} of {pagination.last_page}
                            </p>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => goToPage(pagination.current_page - 1)}
                                    disabled={pagination.current_page <= 1}
                                    className="rounded-lg border border-[#415A77] px-4 py-2 text-sm font-semibold text-[#D4C4A8] hover:border-[#778D7A] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Previous
                                </button>
                                <button
                                    type="button"
                                    onClick={() => goToPage(pagination.current_page + 1)}
                                    disabled={pagination.current_page >= pagination.last_page}
                                    className="rounded-lg bg-[#778D7A] px-4 py-2 text-sm font-bold text-[#0D1B2A] hover:bg-[#91A493] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}
                </div>
                {!hasApiCountries && (
                    <p className="mt-4 text-center text-xs text-[#D4C4A8]/60">
                        Preview mode: sample country data is displayed until the API is connected.
                    </p>
                )}
            </section>

            <footer className="border-t border-[#415A77]/40 px-5 py-6 text-center text-xs tracking-wide text-[#D4C4A8]/60">
                WORLD EXPLORER · DISCOVER MORE OF OUR WORLD
            </footer>
        </main>
    );
}
