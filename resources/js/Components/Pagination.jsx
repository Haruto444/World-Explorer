import { Link } from '@inertiajs/react';

const base = 'inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-bold transition-colors';

export default function Pagination({ current, last, onVisit }) {
    if (!last || last < 2) return null;

    const link = (page, label) => (
        <Link
            href={`/countries?page=${page}`}
            only={['countries', 'pagination']}
            preserveScroll
            preserveState
            onStart={onVisit?.start}
            onSuccess={onVisit?.success}
            onFinish={onVisit?.finish}
            className={`${base} bg-ink text-cream hover:bg-steel`}
        >
            {label}
        </Link>
    );

    const disabled = (label) => (
        <span aria-disabled="true" className={`${base} cursor-not-allowed bg-sand/40 text-steel/60`}>
            {label}
        </span>
    );

    return (
        <nav aria-label="Pagination" className="mt-16 flex items-center justify-between gap-4 border-t border-sand pt-8">
            {current > 1 ? link(current - 1, 'Previous') : disabled('Previous')}

            <p className="text-sm font-semibold text-steel">
                Page {current} of {last}
            </p>

            {current < last ? link(current + 1, 'Next') : disabled('Next')}
        </nav>
    );
}
