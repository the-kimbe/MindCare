import { Head, Link } from '@inertiajs/react';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { Heart, ArrowRight } from 'lucide-react';

export default function Welcome({ auth }) {
    return (
        <div className="h-screen overflow-hidden font-sans">
            <Head title="MindCare - Professional Mental Health Support" />

            <div 
                className="relative h-full bg-cover bg-center" 
                style={{ backgroundImage: "url('/assets/11.jpg')" }}
            >
                {/* Modern Gradient Overlay para sa readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent"></div>

                <div className="relative z-10 h-full flex flex-col container mx-auto px-6 md:px-12">
                    
                    {/* Navigation */}
                    <header className="flex items-center justify-between py-10">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-[#7a0000] rounded-2xl flex items-center justify-center shadow-2xl">
                                <Heart className="text-white" size={24} fill="currentColor" />
                            </div>
                            <span className="text-white font-black text-3xl tracking-tighter">MindCare</span>
                        </div>

                        <nav className="flex items-center text-xl space-x-6">
                            {auth?.user ? (
                                <Link 
                                    href={route('dashboard')} 
                                    className="px-8 py-3 bg-[#7a0000] text-white rounded-full font-bold hover:bg-[#9a0000] shadow-xl transition transform hover:scale-105"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <div className="flex items-center gap-2 md:gap-6">
                                    <Link href={route('login')} className="text-white font-bold hover:text-red-200 transition px-4 py-2">Log in</Link>
                                    <Link 
                                        href={route('register')} 
                                        className="px-8 py-3 bg-white text-[#7a0000] rounded-full font-bold hover:bg-slate-100 transition shadow-lg transform hover:scale-105"
                                    >
                                        Register
                                    </Link>
                                </div>
                            )}
                        </nav>
                    </header>

                    {/* Main Content Area */}
                    <main className="flex-1 flex flex-col md:flex-row items-center justify-center pb-20">
                        
                        {/* Text Content */}
                        <div className="md:w-3/5 text-white space-y-8 animate-in fade-in slide-in-from-left duration-1000">
                            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-[10px] font-black uppercase tracking-[0.2em]">
                                <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                                Private & Secure Consultations
                            </div>

                            <h1 className="text-5xl md:text-8xl font-black leading-[0.9] tracking-tight">
                                Your Mental Health, <br /> 
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-white/80">
                                    Our Priority.
                                </span>
                            </h1>

                            <p className="text-lg md:text-2xl text-white/70 max-w-xl leading-relaxed font-medium">
                                Book consultations with licensed psychologists from home. Manage sessions and access support securely.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-5 pt-6">
                                <Link
                                    href={route(auth?.user ? 'dashboard' : 'login')}
                                    className="px-10 py-5 bg-[#7a0000] text-white rounded-3xl font-black text-xl flex items-center justify-center gap-3 hover:bg-[#9a0000] transition-all shadow-2xl hover:shadow-red-900/40 group active:scale-95"
                                >
                                    Book a Consultation <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
                                </Link>
                                
                                {/* Social Icons Integrated into CTA area */}
                                <div className="flex items-center gap-4 px-6 py-4 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10">
                                    <SocialLink href="https://facebook.com" icon={<FaFacebookF />} color="hover:text-blue-500" />
                                    <SocialLink href="https://twitter.com" icon={<FaTwitter />} color="hover:text-cyan-400" />
                                    <SocialLink href="https://instagram.com" icon={<FaInstagram />} color="hover:text-pink-500" />
                                </div>
                            </div>
                        </div>

                        {/* Right Side Illustration */}
                        <div className="md:w-2/5 hidden md:flex justify-end relative">
                            {/* Decorative Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-red-600/20 blur-[100px] rounded-full"></div>
                            <img
                                src="/assets/12.png"
                                alt="MindCare Support"
                                className="relative w-full max-w-lg drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] "
                            />
                        </div>
                    </main>

                    {/* Footer mini line */}
                    <footer className="py-8 border-t border-white/10 flex justify-between items-center text-white/40 text-[10px] font-bold uppercase tracking-widest">
                        <p>© 2026 MINDCARE PLATFORM</p>
                        <p>SECURE • CONFIDENTIAL • PROFESSIONAL</p>
                    </footer>
                </div>
            </div>
        </div>
    );
}

// Sub-component for social links
function SocialLink({ href, icon, color }) {
    return (
        <a 
            href={href} 
            target="_blank" 
            rel="noopener noreferrer" 
            className={`text-white/60 transition-all transform hover:scale-125 ${color}`}
        >
            {icon}
        </a>
    );
}