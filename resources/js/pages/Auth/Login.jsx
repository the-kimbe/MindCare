import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Heart, ArrowLeft, LogIn } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {/* Background Branding (Matches Landing Page) */}
            <div className="mb-8 flex flex-col items-center">
                <Link href="/" className="group flex flex-col items-center">
                    <div className="w-16 h-16 bg-[#7a0000] rounded-2xl flex items-center justify-center shadow-xl mb-4 group-hover:scale-105 transition-transform">
                        <Heart className="text-white" size={32} fill="currentColor" />
                    </div>
                    <span className="text-[#7a0000] font-black text-3xl tracking-tighter">MindCare</span>
                </Link>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-[2rem] shadow-2xl shadow-red-900/10 border border-slate-100">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-black text-slate-800 tracking-tight">Welcome Back</h1>
                    <p className="text-slate-500 text-sm mt-2 font-medium">Please enter your details to sign in</p>
                </div>

                {status && (
                    <div className="mb-6 p-4 rounded-xl bg-green-50 text-sm font-bold text-green-600 border border-green-100">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-6">
                    {/* Email Input */}
                    <div>
                        <InputLabel htmlFor="email" value="Email Address" className="text-slate-700 font-bold mb-1 ml-1" />
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            placeholder="name@example.com"
                            className="mt-1 block w-full rounded-2xl border-slate-200 focus:border-[#7a0000] focus:ring-[#7a0000] transition-all"
                            autoComplete="username"
                            isFocused={true}
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        <InputError message={errors.email} className="mt-2 text-xs font-bold" />
                    </div>

                    {/* Password Input */}
                    <div>
                        <div className="flex justify-between items-center mb-1 ml-1">
                            <InputLabel htmlFor="password" value="Password" className="text-slate-700 font-bold" />
                            {canResetPassword && (
                                <Link
                                    href={route('password.request')}
                                    className="text-xs font-bold text-[#7a0000] hover:underline"
                                >
                                    Forgot?
                                </Link>
                            )}
                        </div>
                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="mt-1 block w-full rounded-2xl border-slate-200 focus:border-[#7a0000] focus:ring-[#7a0000] transition-all"
                            autoComplete="current-password"
                            placeholder="••••••••"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <InputError message={errors.password} className="mt-2 text-xs font-bold" />
                    </div>

                    {/* Remember Me */}
                    <div className="flex items-center ml-1">
                        <Checkbox
                            name="remember"
                            className="rounded-md border-slate-300 text-[#7a0000] focus:ring-[#7a0000]"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                        />
                        <span className="ms-2 text-sm font-semibold text-slate-500">
                            Keep me logged in
                        </span>
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                        <button
                            disabled={processing}
                            className="w-full flex items-center justify-center gap-2 py-4 bg-[#7a0000] hover:bg-[#5a0000] text-white rounded-2xl font-black text-lg shadow-xl shadow-red-900/20 transition-all active:scale-[0.98] disabled:opacity-50"
                        >
                            <LogIn size={20} />
                            Sign In
                        </button>
                    </div>

                    {/* Register Link */}
                    <div className="text-center pt-4">
                        <p className="text-sm text-slate-500 font-medium">
                            Don't have an account?{' '}
                            <Link href={route('register')} className="text-[#7a0000] font-black hover:underline">
                                Register now
                            </Link>
                        </p>
                    </div>
                </form>
            </div>

            {/* Back to Home */}
            <div className="mt-8 text-center">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-[#7a0000] transition-colors text-sm font-bold uppercase tracking-widest">
                    <ArrowLeft size={16} />
                    Back to Website
                </Link>
            </div>
        </GuestLayout>
    );
}