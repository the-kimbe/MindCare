import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Heart, UserPlus, ArrowLeft } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        role: ''
    });

    const { success, error } = useToast();

    const submit = (e) => {
        e.preventDefault();
        post(route('register'), {
            onSuccess: () => {
                success('Account created successfully!');
            },
            onError: (errors) => {
                error('Failed to create account. Please check the inputs.');
            },
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Create Account" />


            <div className="bg-white/90 backdrop-blur-md p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-white/20">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Join MindCare</h1>
                    <p className="text-slate-500 text-sm mt-2 font-medium">Create your account to get started</p>
                </div>

                <form onSubmit={submit} className="space-y-5">
                    {/* Name */}
                    <div>
                        <InputLabel htmlFor="name" value="Full Name" className="font-bold text-slate-700 ml-1" />
                        <TextInput
                            id="name"
                            name="name"
                            value={data.name}
                            className="mt-1 block w-full rounded-2xl border-slate-200 focus:border-[#7a0000] focus:ring-[#7a0000]"
                            autoComplete="name"
                            isFocused={true}
                            placeholder="John Doe"
                            onChange={(e) => setData('name', e.target.value)}
                            required
                        />
                        <InputError message={errors.name} className="mt-1 text-xs font-bold" />
                    </div>

                    {/* Email */}
                    <div>
                        <InputLabel htmlFor="email" value="Email Address" className="font-bold text-slate-700 ml-1" />
                        <TextInput
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="mt-1 block w-full rounded-2xl border-slate-200 focus:border-[#7a0000] focus:ring-[#7a0000]"
                            autoComplete="username"
                            placeholder="example@gmail.com"
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                        <InputError message={errors.email} className="mt-1 text-xs font-bold" />
                    </div>

                    {/* Role Selection */}
                    <div>
                        <InputLabel htmlFor="role" value="I am a..." className="font-bold text-slate-700 ml-1" />
                        <select
                            id="role"
                            name="role"
                            value={data.role || ''}
                            onChange={(e) => setData('role', e.target.value.toLowerCase())}
                            className="mt-1 block w-full border-slate-200 rounded-2xl shadow-sm focus:border-[#7a0000] focus:ring-[#7a0000] transition-all text-slate-600 font-medium p-3"
                            required
                        >
                            <option value="" disabled>Select your role</option>
                            <option value="client">Client (Seeking Support)</option>
                            <option value="doctor">Doctor (Healthcare Provider)</option>
                        </select>
                        <InputError message={errors.role} className="mt-1 text-xs font-bold" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Password */}
                        <div>
                            <InputLabel htmlFor="password" value="Password" className="font-bold text-slate-700 ml-1" />
                            <TextInput
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                className="mt-1 block w-full rounded-2xl border-slate-200 focus:border-[#7a0000] focus:ring-[#7a0000]"
                                autoComplete="new-password"
                                placeholder="********"
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                            <InputError message={errors.password} className="mt-1 text-xs font-bold" />
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <InputLabel htmlFor="password_confirmation" value="Confirm" className="font-bold text-slate-700 ml-1" />
                            <TextInput
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                value={data.password_confirmation}
                                className="mt-1 block w-full rounded-2xl border-slate-200 focus:border-[#7a0000] focus:ring-[#7a0000]"
                                autoComplete="new-password"
                                placeholder="********"
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="pt-4">
                        <button
                            disabled={processing}
                            className="w-full flex items-center justify-center gap-2 py-4 bg-[#7a0000] hover:bg-[#5a0000] text-white rounded-2xl font-black text-lg shadow-xl shadow-red-900/20 transition-all active:scale-[0.98] disabled:opacity-50"
                        >
                            <UserPlus size={20} />
                            Create Account
                        </button>
                    </div>

                    <div className="text-center pt-4 border-t border-slate-100">
                        <p className="text-sm text-slate-500 font-medium">
                            Already have an account?{' '}
                            <Link href={route('login')} className="text-[#7a0000] font-black hover:underline">
                                Log in
                            </Link>
                        </p>
                    </div>
                </form>
            </div>

            {/* Back Button */}
            <div className="mt-8 text-center">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-[#7a0000] transition-colors text-sm font-bold uppercase tracking-widest">
                    <ArrowLeft size={16} />
                    Back to Home
                </Link>
            </div>
        </GuestLayout>
    );
}