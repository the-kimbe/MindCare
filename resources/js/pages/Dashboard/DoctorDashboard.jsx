import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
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

    console.log(props);
    const {
        totalClients = 0,
        totalAppointments = 0,
        todayAppointments = [],
        pendingAppointments = 0
    } = usePage().props;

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

                        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm w-full">
                            <h2 className="text-lg font-bold text-slate-800 mb-4">Profile Info</h2>

                            <div className="space-y-3 text-sm text-slate-600">
                                <div>
                                    <p className="font-semibold">Specialization</p>
                                    <p className="text-slate-400">-</p>
                                </div>

                                <div>
                                    <p className="font-semibold">Bio</p>
                                    <p className="text-slate-400">-</p>
                                </div>

                                <div>
                                    <p className="font-semibold">Years of Experience</p>
                                    <p className="text-slate-400">-</p>
                                </div>

                                <div>
                                    <p className="font-semibold">Profile Photo</p>
                                    <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                                        No Photo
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
