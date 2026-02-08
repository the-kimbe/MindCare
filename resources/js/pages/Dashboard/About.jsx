import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { 
    CheckCircle, ShieldCheck, Users, Calendar, Heart, Award, 
    MousePointer2, Facebook, Instagram, Twitter, Linkedin, Youtube, MessageCircle 
} from 'lucide-react';

export default function About() {
    const features = [
        { title: 'Safe Space', desc: 'A judgment-free digital clinic designed for your comfort.', icon: <ShieldCheck className="w-8 h-8" /> },
        { title: 'One-Click Access', desc: 'No more long queues. Reach your doctor in seconds.', icon: <MousePointer2 className="w-8 h-8" /> },
        { title: 'Expert Guidance', desc: 'Connect with specialists across various psychology fields.', icon: <Users className="w-8 h-8" /> },
    ];

    const steps = [
        { step: '01', title: 'Choose a Doctor', desc: 'Browse through our list of licensed psychologists and read their profiles.' },
        { step: '02', title: 'Book a Slot', desc: 'Select a date and time that fits your schedule. Pay securely online.' },
        { step: '03', title: 'Start Session', desc: 'Connect via high-quality video call directly through our platform.' }
    ];

    const faqs = [
        { q: "Are the sessions confidential?", a: "Yes. We use end-to-end encryption for all video calls and session notes are only accessible by you and your doctor." },
        { q: "What if I need to reschedule?", a: "You can reschedule up to 24 hours before your session directly through your dashboard." },
        { q: "What payment methods do you accept?", a: "We accept GCash, PayMaya, and major Credit/Debit cards." }
    ];

    const socials = [
        { name: 'Facebook', icon: <Facebook />, href: '#', color: 'hover:bg-blue-600' },
        { name: 'Instagram', icon: <Instagram />, href: '#', color: 'hover:bg-pink-600' },
        { name: 'Twitter', icon: <Twitter />, href: '#', color: 'hover:bg-sky-500' },
        { name: 'LinkedIn', icon: <Linkedin />, href: '#', color: 'hover:bg-blue-700' },
        { name: 'YouTube', icon: <Youtube />, href: '#', color: 'hover:bg-red-600' },
        { name: 'Threads', icon: <MessageCircle />, href: '#', color: 'hover:bg-slate-900' },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="About MindCare" />

            <div className="max-w-6xl mx-auto px-4 py-12">
                
                <div className="relative bg-slate-900 rounded-[3.5rem] p-8 md:p-20 overflow-hidden mb-20 shadow-2xl border border-white/5">
                    <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-[#7a0000] rounded-full blur-[120px] opacity-20"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                        <div className="md:w-1/2 text-white text-center md:text-left">
                            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-6 border border-white/10 backdrop-blur-md">
                                <Award className="w-4 h-4 text-yellow-400" />
                                <span className="text-[10px] font-bold uppercase tracking-widest">MindCare Premium</span>
                            </div>
                            <h1 className="text-4xl md:text-7xl font-black leading-none mb-6 italic">
                                Better Mind <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-[#7a0000]">
                                    Better Life
                                </span>
                            </h1>
                            <p className="text-slate-400 text-lg leading-relaxed mb-8">
                                MindCare leverages modern technology to provide a seamless bridge between you and licensed psychologists.
                            </p>
                            <div className="flex justify-center md:justify-start gap-4">
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map(i => (
                                        <img key={i} className="w-10 h-10 rounded-full border-2 border-slate-900" src={`https://i.pravatar.cc/150?img=${i+20}`} alt="user" />
                                    ))}
                                </div>
                                <div className="text-sm text-left">
                                    <p className="font-bold">1,000+ Users</p>
                                    <p className="text-slate-500 text-xs tracking-tighter uppercase">Joined this month</p>
                                </div>
                            </div>
                        </div>

                        <div className="md:w-1/2 relative">
                            <img src="/assets/12.png" alt="3D Doctor" className="w-full h-auto drop-shadow-2xl animate-float" />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    {features.map((item, i) => (
                        <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:border-[#7a0000]/20 transition-all shadow-sm">
                            <div className="bg-red-50 text-[#7a0000] w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="bg-white rounded-[4rem] p-12 md:p-20 mb-24 border border-slate-50 shadow-sm">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-black text-slate-800 italic">How It Works</h2>
                        <div className="w-20 h-1.5 bg-[#7a0000] mx-auto mt-4 rounded-full"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
                        {steps.map((item, i) => (
                            <div key={i} className="relative group text-center">
                                <div className="text-9xl font-black text-slate-100 absolute inset-0 -top-10 group-hover:text-red-50 transition-colors z-0">
                                    {item.step}
                                </div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-bold text-slate-800 mb-4">{item.title}</h3>
                                    <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="max-w-3xl mx-auto mb-32">
                    <h2 className="text-3xl font-black text-center text-slate-800 mb-12 uppercase italic">Frequent Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <details key={i} className="group bg-white rounded-3xl p-6 cursor-pointer border border-slate-100 shadow-sm open:shadow-md transition-all">
                                <summary className="font-bold text-slate-800 flex justify-between items-center list-none">
                                    {faq.q}
                                    <span className="text-[#7a0000] group-open:rotate-45 transition-transform text-2xl font-light">+</span>
                                </summary>
                                <p className="mt-4 text-slate-500 text-sm leading-relaxed border-t border-slate-50 pt-4">
                                    {faq.a}
                                </p>
                            </details>
                        ))}
                    </div>
                </div>

                <div className="bg-slate-900 rounded-[4rem] p-12 md:p-20 text-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#7a0000]/20 to-transparent"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-black text-white mb-8">Connect With Us</h2>
                        <p className="text-slate-400 mb-12 max-w-xl mx-auto">Follow our journey on social media for daily mental health tips and community updates.</p>
                        
                        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                            {socials.map((social, i) => (
                                <a
                                    key={i}
                                    href={social.href}
                                    className={`p-4 bg-white/5 border border-white/10 text-white rounded-2xl transition-all duration-300 transform hover:-translate-y-2 ${social.color} hover:shadow-[0_10px_30px_rgba(255,255,255,0.1)]`}
                                    title={social.name}
                                >
                                    {React.cloneElement(social.icon, { size: 28 })}
                                </a>
                            ))}
                        </div>

                        <div className="mt-20 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs uppercase font-bold tracking-widest gap-6">
                            <p>© 2026 MindCare System</p>
                            <p className="text-white/40">Creating What You Imagine</p>
                            <div className="flex gap-6">
                                <a href="#" className="hover:text-white">Privacy</a>
                                <a href="#" className="hover:text-white">Terms</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(2deg); }
                }
                .animate-float { animation: float 6s ease-in-out infinite; }
            `}} />
        </AuthenticatedLayout>
    );
}