import React from 'react'
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import { PlayCircle } from 'lucide-react';

export default function DoctorBanner() {
    const { auth } = usePage().props;
    return (
        <div>
            <div className="mb-5 relative bg-white rounded-[3rem] p-8 md:p-16 overflow-hidden shadow-xl border border-white/5">

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-white space-y-4 md:w-2/3 text-center md:text-left">
                        <h1 className="text-4xl md:text-5xl font-black italic tracking-tight">
                            Welcome, <br />
                            <span className="text-red-400">Dr. {auth.user.name}</span>
                        </h1>
                        <p className="text-slate-400 max-w-md mx-auto md:mx-0">
                            Welcome back, Doctor {auth.user.name}. Thank you for your dedication to helping patients live healthier lives. Wishing you a productive and fulfilling day.
                        </p>

                    </div>

                    <div className="md:w-1/3 flex justify-center">
                        <img
                            src="/assets/12.png"
                            alt="3D Doctor"
                            className="w-auto h-auto"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
