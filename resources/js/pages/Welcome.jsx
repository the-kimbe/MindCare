import { Head, Link } from '@inertiajs/react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome" />
            <div
                className="min-h-screen bg-cover bg-center relative"
                style={{ backgroundImage: "url('/assets/11.jpg')" }}
            >
                {/* Overlay for readability */}
                <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative z-10 flex flex-col min-h-screen">
                    {/* Header */}
                    <header className="flex items-center justify-between px-6 md:px-20 py-4">
                        {/* Logo */}
                        <div className="flex items-center space-x-2 py-5">
                            {/* <img src="/assets/mlogo.png" alt="MindCare Logo" className="w-20 h-20" /> */}
                            <span className="text-white font-bold text-xl md:text-2xl">MindCare</span>
                        </div>

                        <nav>
                            {auth?.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="px-4 py-2 rounded-md bg-[#3a0000] text-white font-medium hover:bg-[#7a0000] transition"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <div className="space-x-4">
                                    <Link
                                        href={route('login')}
                                        className="px-4 py-2 rounded-md border border-white text-white font-medium hover:bg-white hover:text-[#5a0000] transition"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="px-4 py-2 rounded-md bg-[#3a0000] text-white font-medium hover:bg-[#7a0000] transition"
                                    >
                                        Register
                                    </Link>
                                </div>
                            )}
                        </nav>
                    </header>

                    {/* Hero Section */}
                    <section className="flex flex-col md:flex-row items-center px-6 md:px-20 pt-8 py-12">

                        <div className="md:w-1/2 text-white space-y-6 z-10 flex flex-col">
                            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                Your Mental Health, <br /> Our Priority
                            </h1>
                            <p className="text-lg md:text-xl max-w-md">
                                MindCare allows you to book consultations with licensed psychologists and doctors from the comfort of your home. Manage your appointments, receive reminders, and access professional mental health support anytime, securely and conveniently.
                            </p>

                            {/* Social Icons */}
                            <div className="flex space-x-4 text-2xl mt-4">
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2d4373]">
                                    <FaFacebookF />
                                </a>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0d95e8]">
                                    <FaTwitter />
                                </a>
                                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#c13584]">
                                    <FaInstagram />
                                </a>
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#005582]">
                                    <FaLinkedinIn />
                                </a>
                            </div>

                            {/* CTA Button */}
                            <div className="mt-6">
                                <Link
                                    href={route(auth?.user ? 'dashboard' : 'login')}
                                    className="px-6 py-3 rounded-lg font-semibold bg-white text-[#5a0000] hover:bg-[#3a0000] hover:text-white transition"
                                >
                                    Book a Consultation
                                </Link>
                            </div>
                        </div>


                        {/* Right - Illustration */}
                        <div className="md:w-1/2 flex justify-center z-10 mt-10 md:mt-0">
                            <img
                                src="/assets/12.png"
                                alt="MindCare Illustration"
                                className="w-96 md:w-full max-w-lg"
                            />
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}
