import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, router } from '@inertiajs/react';
import { useState, useMemo } from 'react';
import {
    Calendar as CalendarIcon,
    Clock,
    Search,
    Filter,
    MoreHorizontal,
    CheckCircle2,
    XCircle,
    Video
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';


export default function DoctorAppointment() {

    const { appointments: initialAppointments = [], completed = 0, pending = 0 } = usePage().props;

    const [appointments, setAppointments] = useState(initialAppointments);

    const getInitials = (name) => {
        if (!name) return '?';
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase();
    };

    const handleAccept = (id) => {
        setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'confirmed' } : a));

        router.patch(`/appointments/${id}/accept`, {}, {
            onSuccess: () => {
                toast.success('Appointment confirmed!');
            },
            onError: () => {
                setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'pending' } : a));
                toast.error('Failed to confirm appointment.');
            }
        });
    };

    const handleDecline = (id) => {
        setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' } : a));

        router.patch(`/appointments/${id}/decline`, {}, {
            onSuccess: () => {
                toast.success('Appointment cancelled!');
            },
            onError: () => {
                setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'pending' } : a));
                toast.error('Failed to cancel appointment.');
            }
        });
    };


    const counts = useMemo(() => {
        const all = appointments.length;
        const completed = appointments.filter(a => a.status === 'confirmed').length;
        const pending = appointments.filter(a => a.status === 'pending').length;
        return { all, completed, pending };
    }, [appointments]);



    return (
        <AuthenticatedLayout>
            <Head title="Manage Appointments" />

            <div className="max-w-7xl mx-auto p-6 space-y-6">
                <Toaster position="top-right" reverseOrder={false} />

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                            Appointment Schedule
                        </h1>
                        <p className="text-slate-500 text-sm">
                            Manage your upcoming consultations and patient queue
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search patient..."
                                className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-[#7a0000] w-64"
                            />
                        </div>

                        <button className="p-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 transition">
                            <Filter size={20} />
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 text-center">
                        <p className="text-amber-600 text-xs font-bold uppercase">All</p>
                        <p className="text-2xl font-black text-amber-700">{counts.all}</p>
                    </div>

                    <div className="bg-blue-100 p-4 rounded-2xl border border-green-100 text-center">
                        <p className="text-green-600 text-xs font-bold uppercase">Completed</p>
                        <p className="text-2xl font-black text-green-700">{counts.completed}</p>
                    </div>

                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 text-center">
                        <p className="text-amber-600 text-xs font-bold uppercase">Pending</p>
                        <p className="text-2xl font-black text-amber-700">{counts.pending}</p>
                    </div>
                </div>





                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">

                    <div className="lg:col-span-2 space-y-4">

                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">

                            {/* Header */}
                            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                                <h2 className="font-bold text-slate-800 flex items-center gap-2">
                                    <CalendarIcon size={20} className="text-[#7a0000]" />
                                    Upcoming Appointments
                                </h2>

                                <span className="text-sm font-medium text-slate-500">
                                    {appointments.length} Total
                                </span>
                            </div>


                            {/* LIST */}
                            <div className="divide-y divide-slate-50">

                                {appointments.length === 0 && (
                                    <div className="text-center py-16 text-slate-400 font-medium">
                                        No appointments yet!
                                    </div>
                                )}


                                {appointments.map((appointment) => (

                                    <div
                                        key={appointment.id}
                                        className="p-5 flex items-center justify-between hover:bg-slate-50 transition"
                                    >

                                        {/* LEFT */}
                                        <div className="flex items-center gap-4">

                                            <div className="w-12 h-12 rounded-full bg-[#7a0000]/10 flex items-center justify-center text-[#7a0000] font-bold">
                                                {getInitials(appointment.client?.name)}
                                            </div>

                                            <div>
                                                <h4 className="font-bold text-slate-800">
                                                    {appointment.client?.name ?? 'Unknown Patient'}
                                                </h4>

                                                <p className="text-sm text-slate-500">
                                                    {appointment.client?.email}
                                                </p>

                                                <p className="text-xs text-slate-400 mt-1">
                                                    {appointment.date} • {appointment.time}
                                                </p>
                                            </div>
                                        </div>


                                        {/* RIGHT */}
                                        <div className="flex items-center gap-3">
                                            {/* STATUS */}
                                            <span className={`
                                                    text-xs font-bold px-3 py-1 rounded-lg
                                                    ${appointment.status === 'completed'
                                                    ? 'bg-green-100 text-green-700'
                                                    : appointment.status === 'confirmed'
                                                        ? 'bg-blue-100 text-blue-700'
                                                        : appointment.status === 'cancelled'
                                                            ? 'bg-red-100 text-red-700'
                                                            : 'bg-amber-100 text-amber-700'
                                                }
    `}>
                                                {appointment.status}
                                            </span>
                                        </div>


                                    </div>

                                ))}

                            </div>
                        </div>
                    </div>


                    <div className="flex flex-col gap-6 h-full">

                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 flex-1">


                            <h3 className="font-bold text-slate-800 flex items-center gap-2">
                                <Clock size={18} className="text-[#7a0000]" />
                                Incoming Requests
                            </h3>


                            <div className="">

                                {appointments
                                    .filter(a => a.status === 'pending')
                                    .slice(0, 5)
                                    .map((appointment) => (

                                        <div key={appointment.id} className="p-4 border border-slate-50 rounded-2xl bg-slate-50/50 hover:bg-white transition-all space-y-3">

                                            <div className="flex justify-between items-start">

                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-bold text-xs">
                                                        {getInitials(appointment.client?.name)}
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-bold text-slate-800">
                                                            {appointment.client?.name}
                                                        </p>

                                                        <p className="text-[10px] text-slate-400 uppercase font-bold">
                                                            Pending Request
                                                        </p>
                                                    </div>
                                                </div>

                                                <span className="text-[10px] font-bold bg-white px-2 py-1 rounded-md shadow-sm border border-slate-100">
                                                    {appointment.date}
                                                </span>
                                            </div>


                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleAccept(appointment.id)}
                                                    className="flex-1 py-2 bg-[#7a0000] text-white text-xs font-bold rounded-lg hover:bg-[#5a0000] transition flex items-center justify-center gap-1"
                                                >
                                                    <CheckCircle2 size={14} /> Accept
                                                </button>

                                                <button
                                                    onClick={() => handleDecline(appointment.id)}
                                                    className="flex-1 py-2 bg-white text-slate-600 border border-slate-200 text-xs font-bold rounded-lg hover:bg-slate-50 transition flex items-center justify-center gap-1"
                                                >
                                                    <XCircle size={14} /> Decline
                                                </button>
                                            </div>

                                        </div>
                                    ))}

                            </div>
                        </div>

                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
