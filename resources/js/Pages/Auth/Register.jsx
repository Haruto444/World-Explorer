import { Link, useForm } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post('/register');
    };

    const inputClass =
        'mt-2 w-full rounded-xl border border-[#D4C4A8] bg-[#F4F1DE] px-4 py-3 text-sm text-[#0D1B2A] outline-none placeholder:text-[#415A77]/60 focus:border-[#5B7260]';
    const labelClass = 'mt-4 block text-xs font-semibold uppercase tracking-wider text-[#415A77]';

    const field = (name, label, type = 'text', autoComplete) => (
        <label className={labelClass}>
            {label}
            <input
                type={type}
                value={data[name]}
                onChange={(e) => setData(name, e.target.value)}
                className={inputClass}
                autoComplete={autoComplete}
            />
            {errors[name] && <span className="mt-1 block text-xs normal-case text-red-600">{errors[name]}</span>}
        </label>
    );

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
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#5B7260]">Join the journey</p>
                    <h1 className="mt-2 text-3xl font-bold">Create account</h1>

                    {field('name', 'Name', 'text', 'name')}
                    {field('email', 'Email', 'email', 'email')}
                    {field('password', 'Password', 'password', 'new-password')}
                    {field('password_confirmation', 'Confirm password', 'password', 'new-password')}

                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-6 w-full rounded-full bg-[#5B7260] px-5 py-3 text-sm font-bold text-[#F4F1DE] hover:bg-[#4A5F4E] disabled:opacity-50"
                    >
                        {processing ? 'Creating...' : 'Register'}
                    </button>

                    <p className="mt-5 text-center text-sm text-[#415A77]">
                        Already registered?{' '}
                        <Link href="/login" className="font-semibold text-[#0D1B2A] underline">
                            Log in
                        </Link>
                    </p>
                </form>
            </section>
        </main>
    );
}
