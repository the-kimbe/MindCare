import React from 'react';
import { Head, usePage, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    User,
    Mail,
    ShieldCheck,
    Calendar,
    Clock,
    ExternalLink,
    MapPin,
    FileText
} from 'lucide-react';

export default function ClientProfile() {
    const { auth, appointments } = usePage().props;
    const user = auth.user;

    // Show only first 3 appointments for minimal view
    const displayAppointments = appointments.slice(0, 3);

    return (
        <AuthenticatedLayout>
            <Head title="My Profile" />

            <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">

                {/* Top Section: Profile Card */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left: Identity Card */}
                    <div className="lg:col-span-1 bg-white rounded-3xl shadow-sm border border-slate-100 p-8 flex flex-col items-center text-center">
                        <div className="w-32 h-32 bg-slate-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden mb-4">
                            {user?.photo ? (
                                <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User size={64} className="text-slate-300" />
                            )}
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800">{user?.name || 'Client Name'}</h2>
                        <span className="mt-2 px-4 py-1 bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-2">
                            <ShieldCheck size={14} /> {user?.role || 'Client'}
                        </span>
                    </div>

                    {/* Right: Personal Information */}
                    <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                        <div className="flex items-center gap-2 mb-8 text-slate-800 border-b border-slate-50 pb-4">
                            <FileText className="text-[#7a0000]" size={24} />
                            <h1 className="text-xl font-bold">Personal Information</h1>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-12">
                            <div className="space-y-1">
                                <p className="text-sm font-semibold text-slate-400 uppercase tracking-tight">Full Name</p>
                                <p className="text-lg font-medium text-slate-800 flex items-center gap-2">
                                    <User size={18} className="text-[#7a0000]" /> {user?.name}
                                </p>
                            </div>

                            <div className="space-y-1">
                                <p className="text-sm font-semibold text-slate-400 uppercase tracking-tight">Email Address</p>
                                <p className="text-lg font-medium text-slate-800 flex items-center gap-2">
                                    <Mail size={18} className="text-[#7a0000]" /> {user?.email}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Appointments Table */}
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                    
                    <div className="p-6 flex justify-between items-center border-b border-slate-50">
                        <div className="flex items-center gap-2">
                            <Calendar className="text-[#7a0000]" size={24} />
                            <h2 className="text-xl font-bold text-slate-800">Upcoming Appointments</h2>
                        </div>
                        <Link
                            href={route('status')} // change to your status route
                            className="text-sm font-semibold text-[#7a0000] hover:underline flex items-center gap-1"
                        >
                            See More <ExternalLink size={16} />
                        </Link>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50">
                                    <th className="px-6 py-3 text-sm font-semibold text-slate-600 uppercase">Provider</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-slate-600 uppercase">Service</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-slate-600 uppercase">Date & Time</th>
                                    <th className="px-6 py-3 text-sm font-semibold text-slate-600 uppercase">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {displayAppointments.map((apt) => (
                                    <tr key={apt.id} className="hover:bg-slate-50/50 transition">
                                        <td className="px-6 py-4 font-medium text-slate-800">{apt.doctor}</td>
                                        <td className="px-6 py-4 text-slate-600 text-sm">{apt.service}</td>
                                        <td className="px-6 py-4 text-slate-500 flex flex-col text-sm">
                                            <span className="font-medium text-slate-700">{apt.date}</span>
                                            <span className="flex items-center gap-1"><Clock size={12} /> {apt.time}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                                apt.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                                apt.status === 'Confirmed' ? 'bg-blue-100 text-blue-700' :
                                                apt.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                                                'bg-amber-100 text-amber-700'
                                            }`}>
                                                {apt.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
