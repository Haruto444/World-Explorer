/**
 * The trip around the world, in the order the page tells it.
 * `arrival` is the short line that carries the reader from the previous stop.
 */
export const JOURNEY = [
    {
        key: 'africa',
        name: 'Africa',
        arrival: 'First stop',
        blurb: 'Deserts, rainforests, highlands and fast-growing cities, from the Sahara to the Cape.',
    },
    {
        key: 'europe',
        name: 'Europe',
        arrival: 'Next stop, across the Mediterranean',
        blurb: 'A compact continent with a patchwork of languages, borders and old cities.',
    },
    {
        key: 'asia',
        name: 'Asia',
        arrival: 'Next stop, travelling east',
        blurb: 'The largest continent by area and population, from the highest mountains to busy coastlines.',
    },
    {
        key: 'oceania',
        name: 'Oceania',
        arrival: 'Next stop, across the Pacific',
        blurb: 'Australia, New Zealand and thousands of islands scattered across the Pacific.',
    },
    {
        key: 'americas',
        name: 'The Americas',
        arrival: 'Next stop, further east over the Pacific',
        blurb: 'Two continents joined by a long mountain chain, from the Arctic north to South America.',
    },
    {
        key: 'antarctic',
        name: 'Antarctic',
        arrival: 'Last stop, at the bottom of the map',
        blurb: 'Cold, remote territories near the South Pole.',
    },
];

const OTHER = {
    key: 'other',
    name: 'More places',
    arrival: 'A few more',
    blurb: 'These countries have no region listed in the data.',
};

const ALIASES = {
    africa: 'africa',
    europe: 'europe',
    asia: 'asia',
    oceania: 'oceania',
    americas: 'americas',
    america: 'americas',
    'north america': 'americas',
    'south america': 'americas',
    'central america': 'americas',
    'latin america': 'americas',
    caribbean: 'americas',
    antarctic: 'antarctic',
    antarctica: 'antarctic',
};

function regionKey(region) {
    const raw = typeof region === 'string' ? region : region?.name ?? region?.common ?? '';
    return ALIASES[raw.trim().toLowerCase()] ?? 'other';
}

/**
 * Groups one page of countries into journey stops.
 * Stops with no countries on this page are skipped.
 */
export function groupByRegion(countries) {
    const buckets = new Map();

    countries.forEach((country) => {
        const key = regionKey(country.region);
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(country);
    });

    return [...JOURNEY, OTHER]
        .filter((stop) => buckets.has(stop.key))
        .map((stop) => ({ stop, countries: buckets.get(stop.key) }));
}
