import { useState } from 'react';

const numberFormat = new Intl.NumberFormat('en-US');

function Flag({ country }) {
    const [failed, setFailed] = useState(false);
    const url = country.flag?.url_png;
    const name = country.names?.common || 'this country';

    if (url && !failed) {
        return (
            <img
                src={url}
                alt={country.flag?.description || `Flag of ${name}`}
                loading="lazy"
                onError={() => setFailed(true)}
                className="h-full w-full object-contain p-3"
            />
        );
    }

    // Shown when the image is missing or cannot load (for example, offline).
    return (
        <span className="text-6xl" role="img" aria-label={`Flag of ${name}`}>
            {country.flag?.emoji || '🏳️'}
        </span>
    );
}

export default function CountryCard({ country }) {
    const capital = country.capitals?.[0]?.name;
    const extraCapitals = (country.capitals?.length ?? 0) - 1;
    const population = country.population;

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-white/60 transition-shadow hover:shadow-md">
            <div className="flex aspect-[3/2] items-center justify-center bg-sand/30">
                <Flag country={country} />
            </div>

            <div className="flex flex-1 flex-col gap-2 p-5">
                <h4 className="text-lg font-extrabold leading-snug text-ink">
                    {country.names?.common || 'Unknown country'}
                </h4>

                <dl className="space-y-0.5 text-sm text-steel">
                    <div className="flex gap-2">
                        <dt className="w-24 shrink-0">Capital</dt>
                        <dd className="font-semibold text-ink">
                            {capital || 'Not listed'}
                            {extraCapitals > 0 && <span className="font-normal text-steel"> and {extraCapitals} more</span>}
                        </dd>
                    </div>
                    <div className="flex gap-2">
                        <dt className="w-24 shrink-0">Population</dt>
                        <dd className="font-semibold text-ink">
                            {typeof population === 'number' ? numberFormat.format(population) : 'Not listed'}
                        </dd>
                    </div>
                </dl>
            </div>
        </article>
    );
}
