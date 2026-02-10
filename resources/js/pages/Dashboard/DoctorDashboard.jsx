import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link } from '@inertiajs/react';
import DoctorBanner from '../components/doctors/DoctorBanner';
import DoctorStats from '../components/doctors/DoctorStats';
import { Users, ShieldCheck, HeartPulse, BrainCircuit, ArrowRight } from 'lucide-react'; // Added ArrowRight

export default function DoctorDashboard() {
    const { auth } = usePage().props;
    const doctor = auth?.user?.doctor;

    return (
        <AuthenticatedLayout>
            <Head title="Doctor Dashboard" />

            <div className="max-w-7xl mx-auto space-y-8 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                    <DoctorBanner />

                    {/* Doctor Profile */}
                    <div className="bg-white rounded-3xl p-10 border border-slate-100 shadow-sm w-full relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-16 -mt-16 z-0" />
                        <div className="relative z-10">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                    <Users size={20} className="text-[#7a0000]" />
                                    Professional Profile
                                </h2>
                                <Link
                                    href={route('doctor.profile')}
                                    className="text-xs font-bold text-[#7a0000] hover:underline uppercase tracking-wider"
                                >
                                    Edit Details
                                </Link>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-8 items-start">
                                <div className="relative group">
                                    {doctor?.profile_photo_url ? (
                                        <img
                                            src={doctor.profile_photo_url}
                                            alt={auth?.user?.name}
                                            className="w-32 h-32 rounded-2xl object-cover shadow-md ring-4 ring-slate-50"
                                        />
                                    ) : (
                                        <div className="w-32 h-32 bg-slate-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-200">
                                            <Users size={40} className="text-slate-300" />
                                        </div>
                                    )}
                                </div>

                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4 w-full">
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</p>
                                        <p className="text-base font-semibold text-slate-700">{auth?.user?.name || 'N/A'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Specialization</p>
                                        <p className="text-base font-semibold text-[#7a0000]">{doctor?.specialization || 'N/A'}</p>
                                    </div>
                                    <div className="space-y-1 md:col-span-2">
                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Brief Bio</p>
                                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 italic">
                                            "{doctor?.bio || 'No bio provided yet.'}"
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <DoctorStats />

                {/* Section 3: Professional Insights */}
                <div className="pt-4">
                    <div className="flex items-center justify-between mb-6 px-2">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">Professional Insights</h3>
                            <p className="text-sm text-slate-500 font-medium">Core pillars of your clinical practice</p>
                        </div>
                        <div className="h-1 flex-1 mx-8 bg-slate-100 rounded-full hidden md:block"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <InsightCard
                            icon={<ShieldCheck size={24} />}
                            title="Ethical Boundaries"
                            desc="Maintaining professional neutrality and confidentiality is the foundation of the therapeutic alliance."
                            bgColor="bg-red-50"
                            iconColor="text-[#7a0000]"
                            hoverBg="group-hover:bg-[#7a0000]"
                        />
                        <InsightCard
                            icon={<HeartPulse size={24} />}
                            title="Practitioner Wellness"
                            desc="Preventing compassion fatigue starts with regular self-supervision and healthy boundaries."
                            bgColor="bg-blue-50"
                            iconColor="text-blue-600"
                            hoverBg="group-hover:bg-blue-600"
                        />
                        <InsightCard
                            icon={<BrainCircuit size={24} />}
                            title="CBT & Modern Practice"
                            desc="Integrating Cognitive Behavioral techniques helps patients build actionable coping mechanisms."
                            bgColor="bg-amber-50"
                            iconColor="text-amber-600"
                            hoverBg="group-hover:bg-amber-600"
                        />
                    </div>
                </div>

                {/* Section 4: Patient Progress & Resource Library */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
                    <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold text-slate-800">Active Treatment Focus</h3>
                            <span className="text-xs font-bold text-[#7a0000] bg-red-50 px-3 py-1 rounded-full uppercase tracking-wider">Live Metrics</span>
                        </div>
                        <div className="space-y-6">
                            <ProgressItem label="Cognitive Behavioral Therapy (CBT)" count={12} percentage={75} color="bg-[#7a0000]" />
                            <ProgressItem label="Anxiety Management" count={8} percentage={45} color="bg-blue-600" />
                            <ProgressItem label="Depression Recovery Tracking" count={5} percentage={30} color="bg-amber-500" />
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-[2.5rem] p-8 relative overflow-hidden shadow-xl">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                        <div className="relative z-10 h-full flex flex-col">
                            <h3 className="text-white text-xl font-bold mb-6 italic">Clinical Toolkit</h3>
                            <div className="space-y-4 flex-1">
                                <ResourceLink title="DSM-5 Quick Reference" />
                                <ResourceLink title="Patient Consent Forms" />
                                <ResourceLink title="CBT Worksheet PDF" />
                            </div>
                            <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10">
                                <p className="text-xs text-slate-400 leading-relaxed italic">
                                    "The good life is a process, not a state of being."
                                </p>
                                <p className="text-[10px] text-white font-bold mt-2 uppercase tracking-widest">— Carl Rogers</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

/* --- HELPER COMPONENTS (Defined OUTSIDE the main component) --- */

function InsightCard({ icon, title, desc, bgColor, iconColor, hoverBg }) {
    return (
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className={`w-12 h-12 ${bgColor} rounded-2xl flex items-center justify-center mb-4 ${hoverBg} transition-colors`}>
                <div className={`${iconColor} group-hover:text-white transition-colors`}>{icon}</div>
            </div>
            <h4 className="font-bold text-slate-800 mb-2">{title}</h4>
            <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
        </div>
    );
}

function ProgressItem({ label, count, percentage, color }) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm">
                <span className="font-bold text-slate-700">{label}</span>
                <span className="text-slate-400 font-medium">{count} Patients</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                    className={`h-full ${color} rounded-full transition-all duration-1000`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
}

function ResourceLink({ title }) {
    return (
        <button className="w-full flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition group">
            <span className="text-slate-300 text-sm font-medium group-hover:text-white transition-colors">{title}</span>
            <ArrowRight size={14} className="text-slate-500 group-hover:text-white group-hover:translate-x-1 transition-all" />
        </button>
    );
}