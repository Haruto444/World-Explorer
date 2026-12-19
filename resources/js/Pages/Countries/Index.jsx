import { router } from '@inertiajs/react';

export default function Index({ countries, pagination }) {
    console.log('COUNTRIES:', countries);
    console.log('PAGINATION:', pagination);

    const goToPage = (page) => {
        router.get('/countries', { page }, {
            preserveScroll: false,
            preserveState: false,
        });
    };

    return (
        <main className="min-h-screen bg-slate-950 text-white p-8">
            <div className="max-w-7xl mx-auto">

                <h1 className="text-4xl font-bold mb-2">
                    Explore the World
                </h1>

                <p className="text-slate-400 mb-8">
                    Discover countries, cultures, and places around the world.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                    {countries.map((country) => (
                        <div
                            key={country.codes?.alpha_2 || country.names?.common}
                            className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800"
                        >
                            {country.flag?.url_png ? (
                                <img
                                    src={country.flag.url_png}
                                    alt={country.flag.description || `Flag of ${country.names?.common}`}
                                    className="w-full h-40 object-cover"
                                />
                            ) : (
                                <div className="w-full h-40 flex items-center justify-center text-7xl bg-slate-800">
                                    {country.flag?.emoji || '🌍'}
                                </div>
                            )}

                            <div className="p-5">
                                <h2 className="text-xl font-bold mb-3">
                                    {country.names?.common || 'Unknown Country'}
                                </h2>

                                <p className="text-slate-300 text-sm">
                                    Capital: {country.capitals?.[0]?.name || 'N/A'}
                                </p>

                                <p className="text-slate-300 text-sm">
                                    Region: {country.region || 'N/A'}
                                </p>

                                <p className="text-slate-300 text-sm">
                                    Population: {country.population?.toLocaleString() || 'N/A'}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>

                {/* Pagination */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">

                    <p className="text-slate-400">
                        Page {pagination.current_page} of {pagination.last_page}
                        {' '}({pagination.total.toLocaleString()} countries)
                    </p>

                    <div className="flex gap-3">

                        <button
                            onClick={() => goToPage(pagination.current_page - 1)}
                            disabled={pagination.current_page <= 1}
                            className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        <button
                            onClick={() => goToPage(pagination.current_page + 1)}
                            disabled={pagination.current_page >= pagination.last_page}
                            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>

                    </div>
                </div>

            </div>
        </main>
    );
}
