import { useState } from 'react';
import { Link, router, useForm, usePage } from '@inertiajs/react';

function FavoriteCard({ favorite }) {
    const [editing, setEditing] = useState(false);
    const [confirmingDelete, setConfirmingDelete] = useState(false);
    const [imgFailed, setImgFailed] = useState(false);

    const { data, setData, patch, processing, errors, reset } = useForm({
        note: favorite.note ?? '',
    });

    const save = (event) => {
        event.preventDefault();
        patch(`/favorites/${favorite.id}`, {
            preserveScroll: true,
            onSuccess: () => setEditing(false),
        });
    };

    const cancel = () => {
        reset();
        setEditing(false);
    };

    const remove = () => {
        router.delete(`/favorites/${favorite.id}`, { preserveScroll: true });
    };

    return (
        <article className="overflow-hidden rounded-2xl border border-[#415A77]/60 bg-[#0D1B2A]">
            <div className="flex h-32 items-center justify-center border-b border-[#415A77]/40 bg-gradient-to-br from-[#1B263B] to-[#415A77]/60">
                {favorite.flag_url && !imgFailed ? (
                    <img
                        src={favorite.flag_url}
                        alt={`Flag of ${favorite.country_name}`}
                        onError={() => setImgFailed(true)}
                        className="max-h-20 max-w-[70%] rounded-md object-contain shadow-lg"
                    />
                ) : (
                    <span className="text-6xl" role="img" aria-label={`Flag of ${favorite.country_name}`}>
                        {favorite.flag_emoji || '🌍'}
                    </span>
                )}
            </div>

            <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                    <div>
                        <h3 className="text-xl font-bold">{favorite.country_name}</h3>
                        <p className="mt-1 text-sm text-[#778D7A]">{favorite.region || 'Other'}</p>
                    </div>
                    <span className="rounded-lg border border-[#415A77] px-2 py-1 text-xs font-semibold text-[#D4C4A8]">
                        {favorite.country_code}
                    </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#415A77]/40 pt-4">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#778D7A]">Capital</p>
                        <p className="mt-1 text-sm">{favorite.capital || 'Not listed'}</p>
                    </div>
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#778D7A]">Population</p>
                        <p className="mt-1 text-sm">
                            {favorite.population ? Number(favorite.population).toLocaleString() : 'Not available'}
                        </p>
                    </div>
                </div>

                <div className="mt-4 border-t border-[#415A77]/40 pt-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#778D7A]">My note</p>

                    {editing ? (
                        <form onSubmit={save} className="mt-2">
                            <textarea
                                value={data.note}
                                onChange={(e) => setData('note', e.target.value)}
                                rows={3}
                                maxLength={500}
                                autoFocus
                                className="w-full rounded-xl border border-[#415A77] bg-[#1B263B] px-3 py-2 text-sm text-[#F4F1DE] outline-none placeholder:text-[#D4C4A8]/50 focus:border-[#778D7A]"
                                placeholder="Why do you want to visit?"
                            />
                            <div className="mt-1 flex items-center justify-between text-xs">
                                <span className="text-red-400">{errors.note}</span>
                                <span className="text-[#D4C4A8]/60">{data.note.length}/500</span>
                            </div>
                            <div className="mt-2 flex gap-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-[#778D7A] px-4 py-2 text-sm font-bold text-[#0D1B2A] hover:bg-[#91A493] disabled:opacity-50"
                                >
                                    {processing ? 'Saving...' : 'Save'}
                                </button>
                                <button
                                    type="button"
                                    onClick={cancel}
                                    className="rounded-lg border border-[#415A77] px-4 py-2 text-sm font-semibold text-[#D4C4A8] hover:border-[#778D7A]"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    ) : (
                        <p className="mt-2 min-h-[1.5rem] whitespace-pre-wrap text-sm text-[#F4F1DE]">
                            {favorite.note || <span className="text-[#D4C4A8]/50">No note yet.</span>}
                        </p>
                    )}
                </div>

                {!editing && (
                    <div className="mt-4 flex gap-2">
                        <button
                            type="button"
                            onClick={() => setEditing(true)}
                            className="rounded-lg border border-[#415A77] px-4 py-2 text-sm font-semibold text-[#D4C4A8] hover:border-[#778D7A] hover:text-[#F4F1DE]"
                        >
                            Edit note
                        </button>
                        {confirmingDelete ? (
                            <>
                                <button
                                    type="button"
                                    onClick={remove}
                                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-bold text-white hover:bg-red-400"
                                >
                                    Confirm remove
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setConfirmingDelete(false)}
                                    className="rounded-lg px-3 py-2 text-sm text-[#D4C4A8] hover:text-[#F4F1DE]"
                                >
                                    Cancel
                                </button>
                            </>
                        ) : (
                            <button
                                type="button"
                                onClick={() => setConfirmingDelete(true)}
                                className="rounded-lg border border-red-400/40 px-4 py-2 text-sm font-semibold text-red-300 hover:border-red-400"
                            >
                                Remove
                            </button>
                        )}
                    </div>
                )}
            </div>
        </article>
    );
}

export default function Index({ favorites }) {
    const { flash } = usePage().props;
    const items = favorites?.data ?? [];

    return (
        <main className="min-h-screen bg-[#0D1B2A] text-[#F4F1DE]">
            <header className="border-b border-[#415A77]/40">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
                    <Link href="/countries" className="text-lg font-extrabold tracking-[0.18em]">
                        WORLD<span className="text-[#778D7A]">.</span>EXPLORER
                    </Link>
                    <nav className="flex items-center gap-7 text-sm text-[#D4C4A8]">
                        <Link href="/countries" className="transition hover:text-[#F4F1DE]">Countries</Link>
                        <Link href="/favorites" className="font-semibold text-[#F4F1DE]">Favorites</Link>
                        <button type="button" onClick={() => router.post('/logout')} className="transition hover:text-[#F4F1DE]">
                            Log out
                        </button>
                    </nav>
                </div>
            </header>

            <section className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#778D7A]">Your collection</p>
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">My favorite places</h1>
                <p className="mt-3 max-w-2xl text-[#D4C4A8]/85">
                    The countries you saved, with your own notes on why they made the list.
                </p>

                {flash?.success && (
                    <div className="mt-6 rounded-xl border border-[#778D7A]/60 bg-[#778D7A]/10 px-4 py-3 text-sm text-[#D4C4A8]">
                        {flash.success}
                    </div>
                )}

                {items.length > 0 ? (
                    <>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {items.map((favorite) => (
                                <FavoriteCard key={favorite.id} favorite={favorite} />
                            ))}
                        </div>

                        {favorites.last_page > 1 && (
                            <div className="mt-8 flex items-center justify-between border-t border-[#415A77]/50 pt-6">
                                <p className="text-sm text-[#D4C4A8]/80">
                                    Page {favorites.current_page} of {favorites.last_page}
                                </p>
                                <div className="flex gap-2">
                                    <Link
                                        href={favorites.prev_page_url || '#'}
                                        preserveScroll
                                        className={`rounded-lg border border-[#415A77] px-4 py-2 text-sm font-semibold text-[#D4C4A8] ${
                                            favorites.prev_page_url ? 'hover:border-[#778D7A]' : 'pointer-events-none opacity-40'
                                        }`}
                                    >
                                        Previous
                                    </Link>
                                    <Link
                                        href={favorites.next_page_url || '#'}
                                        preserveScroll
                                        className={`rounded-lg bg-[#778D7A] px-4 py-2 text-sm font-bold text-[#0D1B2A] ${
                                            favorites.next_page_url ? 'hover:bg-[#91A493]' : 'pointer-events-none opacity-40'
                                        }`}
                                    >
                                        Next
                                    </Link>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <div className="mt-10 rounded-2xl border border-dashed border-[#415A77] px-5 py-14 text-center">
                        <p className="text-4xl">🤍</p>
                        <h2 className="mt-3 text-lg font-semibold">No favorites yet</h2>
                        <p className="mt-1 text-sm text-[#D4C4A8]/75">
                            Tap the heart on any country to save it here.
                        </p>
                        <Link
                            href="/countries"
                            className="mt-5 inline-block rounded-full bg-[#778D7A] px-5 py-2 text-sm font-bold text-[#0D1B2A] hover:bg-[#91A493]"
                        >
                            Browse countries
                        </Link>
                    </div>
                )}
            </section>
        </main>
    );
}
