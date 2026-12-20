import { Link, useForm } from '@inertiajs/react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (event) => {
        event.preventDefault();
        post('/login');
    };

    const inputClass =
        'mt-2 w-full rounded-xl border border-[#D4C4A8] bg-[#F4F1DE] px-4 py-3 text-sm text-[#0D1B2A] outline-none placeholder:text-[#415A77]/60 focus:border-[#5B7260]';

    return (
        <main className="flex min-h-screen flex-col bg-[#F4F1DE] text-[#0D1B2A]">
            <header className="border-b border-[#D4C4A8]">
                <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
                    <Link href="/countries" className="text-lg font-extrabold tracking-[0.18em]">
                        WORLD<span className="text-[#5B7260]">.</span>EXPLORER
                    </Link>
                </div>
            </header>

            <section className="flex flex-1 items-center justify-center px-5 py-12">
                <form
                    onSubmit={submit}
                    className="w-full max-w-md rounded-3xl border border-[#D4C4A8] bg-[#FBF9F0] p-7 shadow-2xl shadow-black/10"
                >
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#5B7260]">Welcome back</p>
                    <h1 className="mt-2 text-3xl font-bold">Log in</h1>

                    <label className="mt-6 block text-xs font-semibold uppercase tracking-wider text-[#415A77]">
                        Email
                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className={inputClass}
                            autoComplete="email"
                            autoFocus
                        />
                        {errors.email && <span className="mt-1 block text-xs normal-case text-red-600">{errors.email}</span>}
                    </label>

                    <label className="mt-4 block text-xs font-semibold uppercase tracking-wider text-[#415A77]">
                        Password
                        <input
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className={inputClass}
                            autoComplete="current-password"
                        />
                        {errors.password && <span className="mt-1 block text-xs normal-case text-red-600">{errors.password}</span>}
                    </label>

                    <label className="mt-4 flex items-center gap-2 text-sm text-[#415A77]">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        Remember me
                    </label>

                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-6 w-full rounded-full bg-[#5B7260] px-5 py-3 text-sm font-bold text-[#F4F1DE] hover:bg-[#4A5F4E] disabled:opacity-50"
                    >
                        {processing ? 'Logging in...' : 'Log in'}
                    </button>

                    <p className="mt-5 text-center text-sm text-[#415A77]">
                        No account yet?{' '}
                        <Link href="/register" className="font-semibold text-[#0D1B2A] underline">
                            Register
                        </Link>
                    </p>
                </form>
            </section>
        </main>
    );
}
