/**
 * Sample countries for building the UI while the REST Countries API key is
 * not working. Populations are rounded and for layout testing only.
 * Index.jsx uses these only under `npm run dev`, and only when the API
 * returned nothing. They never appear in a production build.
 */
const c = (name, code, capital, population, region, emoji) => ({
    names: { common: name },
    codes: { alpha_2: code },
    capitals: capital ? [{ name: capital }] : [],
    population,
    region,
    flag: { emoji, url_png: null },
});

export const SAMPLE_COUNTRIES = [
    c('Nigeria', 'NG', 'Abuja', 223800000, 'Africa', '🇳🇬'),
    c('Egypt', 'EG', 'Cairo', 114500000, 'Africa', '🇪🇬'),
    c('Kenya', 'KE', 'Nairobi', 55100000, 'Africa', '🇰🇪'),
    c('France', 'FR', 'Paris', 68200000, 'Europe', '🇫🇷'),
    c('Germany', 'DE', 'Berlin', 84500000, 'Europe', '🇩🇪'),
    c('Japan', 'JP', 'Tokyo', 124500000, 'Asia', '🇯🇵'),
    c('Philippines', 'PH', 'Manila', 115800000, 'Asia', '🇵🇭'),
    c('India', 'IN', 'New Delhi', 1428600000, 'Asia', '🇮🇳'),
    c('Australia', 'AU', 'Canberra', 26600000, 'Oceania', '🇦🇺'),
    c('New Zealand', 'NZ', 'Wellington', 5200000, 'Oceania', '🇳🇿'),
    c('Brazil', 'BR', 'Brasília', 216400000, 'Americas', '🇧🇷'),
    c('Canada', 'CA', 'Ottawa', 40100000, 'Americas', '🇨🇦'),
    c('Mexico', 'MX', 'Mexico City', 128500000, 'Americas', '🇲🇽'),
];
