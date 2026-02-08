import { Link } from '@inertiajs/react';

export default function GuestLayout({ children, auth }) {
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">

            {/* HEADER */}
            <header className="w-full bg-white shadow-sm border-b">
                <div className="flex items-center justify-between px-6 md:px-20 py-4">

                    {/* CLICKABLE LOGO */}
                    <Link href={route('home')} className="flex items-center space-x-2">
                        <img
                            src="/assets/mlogo.png"
                            alt="MindCare Logo"
                            className="w-16 h-16 object-contain"
                        />
                        <span className="text-gray-900 font-bold text-xl md:text-2xl">
                            MindCare
                        </span>
                    </Link>

                    {/* Navigation */}
                    <nav>
                        {auth?.user ? (
                            <Link
                                href={route('dashboard')}
                                className="px-5 py-2 rounded-lg bg-[#5a0000] text-white font-medium hover:bg-[#7a0000] transition"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <div className="space-x-3">
                                <Link
                                    href={route('login')}
                                    className="px-5 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="px-5 py-2 rounded-lg bg-[#5a0000] text-white font-medium hover:bg-[#7a0000] transition"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                    </nav>




                </div>
            </header>

            <main className="flex flex-1 items-center justify-center px-4">
                <div className="w-full max-w-md">

                    <div className="bg-white px-6 py-6 shadow-lg rounded-xl">
                        {children}
                    </div>

                    {/* Back Button */}
                    <Link
                        href={route('home')}
                        className="mt-4 w-full flex justify-center px-4 py-2 rounded-lg border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
                    >
                         Back to Home
                    </Link>

                </div>
            </main>

        </div>
    );
}
