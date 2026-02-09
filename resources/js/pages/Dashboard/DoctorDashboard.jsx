import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link } from '@inertiajs/react';
import {
    Users,
    CalendarCheck,
    Clock,
    TrendingUp,
    MoreHorizontal,
} from 'lucide-react';
import DoctorBanner from '../components/doctors/DoctorBanner';
import DoctorStats from '../components/doctors/DoctorStats';
import DoctorTodaysAppointment from '../components/doctors/DoctorTodaysAppointment';

export default function DoctorDashboard() {
    const { props } = usePage();

    const { auth, totalClients = 0, totalAppointments = 0, todayAppointments = [], pendingAppointments = 0 } = usePage().props;
    const doctor = auth?.user?.doctor;


    const stats = [
        { label: 'Total Clients', value: totalClients, color: 'bg-blue-500', icon: <Users /> },
        { label: 'Total Appointments', value: totalAppointments, color: 'bg-green-500', icon: <CalendarCheck /> },
        { label: "Today's Appointments", value: todayAppointments.length, color: 'bg-yellow-500', icon: <Clock /> },
        { label: 'Pending Appocintments', value: pendingAppointments, color: 'bg-red-500', icon: <TrendingUp /> },
    ];

    const getStatusStyles = (status) => {
        switch (status.toLowerCase()) {
            case 'waiting':
                return 'bg-orange-50 text-orange-600 border-orange-100';
            case 'upcoming':
                return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'confirmed':
                return 'bg-emerald-50 text-emerald-700 border-emerald-100';
            case 'cancelled':
                return 'bg-rose-50 text-rose-700 border-rose-100';
            default:
                return 'bg-slate-50 text-slate-700 border-slate-100';
        }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Doctor Dashboard" />

            <div className="max-w-7xl mx-auto space-y-8">


                <div className="space-y-3">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

                        <DoctorBanner />

                        <div className="bg-white rounded-3xl mt-4 p-10 border border-slate-100 shadow-sm w-full relative overflow-hidden">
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
                                    {/* Left: Enhanced Photo Frame */}
                                    <div className="relative group">
                                        {doctor?.profile_photo_url ? (
                                            <div className="relative">
                                                <img
                                                    src={doctor.profile_photo_url}
                                                    alt={auth?.user?.name}
                                                    className="w-32 h-32 rounded-2xl object-cover shadow-md ring-4 ring-slate-50"
                                                />
                                                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5" />
                                            </div>
                                        ) : (
                                            <div className="w-32 h-32 bg-slate-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-200">
                                                <Users size={40} className="text-slate-300" />
                                            </div>
                                        )}
                                    </div>

                                    {/* Right: Organized Data Grid */}
                                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4 w-full">
                                        <div className="space-y-1">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Full Name</p>
                                            <p className="text-base font-semibold text-slate-700">{auth?.user?.name || 'N/A'}</p>
                                        </div>

                                        <div className="space-y-1">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Specialization</p>
                                            <p className="text-base font-semibold text-[#7a0000]">{doctor?.specialization || 'N/A'}</p>
                                        </div>

                                        <div className="space-y-1">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Experience</p>
                                            <p className="text-base font-semibold text-slate-700">{doctor?.experience_years ? `${doctor.experience_years} Years` : 'N/A'}</p>
                                        </div>

                                        <div className="space-y-1">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">email</p>
                                            <p className="text-base font-semibold text-slate-700">{auth?.user.email || 'N/A'}</p>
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

                    <DoctorStats stats={stats} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <DoctorTodaysAppointment todayAppointments={todayAppointments} />

                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-slate-800 italic px-2">Quick Actions</h2>
                        <div className="grid grid-cols-1 gap-4">
                            <button className="p-6 bg-[#7a0000] text-white rounded-[2rem] shadow-xl shadow-red-900/20 hover:scale-[1.02] transition-transform text-left group">
                                <CalendarCheck className="mb-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                                <h4 className="font-bold text-lg">Manage Slots</h4>
                                <p className="text-xs opacity-70">Update your weekly availability</p>
                            </button>

                            <button className="p-6 bg-slate-800 text-white rounded-[2rem] shadow-xl hover:scale-[1.02] transition-transform text-left group">
                                <Users className="mb-4 opacity-50 group-hover:opacity-100 transition-opacity text-blue-400" />
                                <h4 className="font-bold text-lg">Patient Records</h4>
                                <p className="text-xs opacity-70">View clinical history and notes</p>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
