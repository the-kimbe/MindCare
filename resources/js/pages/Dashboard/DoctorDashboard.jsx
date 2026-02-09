import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import { 
    Users, 
    CalendarCheck, 
    Clock, 
    TrendingUp, 
    MoreHorizontal,
    PlayCircle
} from 'lucide-react';

export default function DoctorDashboard() {
    const { auth } = usePage().props;

    const stats = [
        { label: 'Total Patients', value: '124', icon: <Users />, color: 'bg-blue-500' },
        { label: 'Today Sessions', value: '8', icon: <CalendarCheck />, color: 'bg-green-500' },
        { label: 'Avg. Rating', value: '4.9', icon: <TrendingUp />, color: 'bg-yellow-500' },
    ];

    const todayAppointments = [
        { id: 1, patient: 'Jasfer Monton', time: '10:00 AM', type: 'Online', status: 'Upcoming' },
        { id: 2, patient: 'Alyssa Valdez', time: '11:30 AM', type: 'Face-to-Face', status: 'Waiting' },
        { id: 3, patient: 'Juan Dela Cruz', time: '02:00 PM', type: 'Online', status: 'Upcoming' },
    ];

    return (
        <AuthenticatedLayout>
            <Head title="Doctor Dashboard" />

            <div className="max-w-7xl mx-auto space-y-8">
                
                {/* 3D Header Banner for Doctor */}
                <div className="relative bg-slate-900 rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-2xl border border-white/5">
                    <div className="absolute top-[-20%] left-[-10%] w-80 h-80 bg-[#7a0000] rounded-full blur-[100px] opacity-30"></div>
                    
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="text-white space-y-4 md:w-2/3 text-center md:text-left">
                            <h1 className="text-4xl md:text-5xl font-black italic tracking-tight">
                                Welcome, <br />
                                <span className="text-red-400">Dr. {auth.user.name}</span>
                            </h1>
                            <p className="text-slate-400 max-w-md mx-auto md:mx-0">
                                You have <span className="text-white font-bold">8 consultations</span> scheduled for today. Your first patient is waiting in the virtual room.
                            </p>
                            <button className="flex items-center gap-2 bg-[#7a0000] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#5a0000] transition-all mx-auto md:mx-0 shadow-lg shadow-red-900/40">
                                <PlayCircle size={20} />
                                Start Next Session
                            </button>
                        </div>

                        {/* 3D Doctor Illustration (Same consistent visual) */}
                        <div className="md:w-1/3 flex justify-center">
                            <img 
                                src="/assets/12.png" 
                                alt="3D Doctor" 
                                className="w-64 h-auto drop-shadow-[0_20px_20px_rgba(122,0,0,0.5)] animate-bounce-slow"
                            />
                        </div>
                    </div>
                </div>

                {/* Quick Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-5">
                            <div className={`${stat.color} p-4 rounded-2xl text-white shadow-lg`}>
                                {React.cloneElement(stat.icon, { size: 28 })}
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-3xl font-black text-slate-800">{stat.value}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Today's Schedule List (Wide) */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center justify-between px-2">
                            <h2 className="text-xl font-bold text-slate-800 italic">Today's Appointments</h2>
                            <button className="text-[#7a0000] text-sm font-bold hover:underline">View Full Calendar</button>
                        </div>

                        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                            {todayAppointments.map((appt, i) => (
                                <div key={appt.id} className={`flex items-center justify-between p-6 hover:bg-slate-50 transition-colors ${i !== todayAppointments.length - 1 ? 'border-b border-slate-50' : ''}`}>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-red-50 text-[#7a0000] rounded-xl flex items-center justify-center font-black">
                                            {appt.patient.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800">{appt.patient}</h4>
                                            <p className="text-xs text-slate-400 font-medium">{appt.type} Consultation</p>
                                        </div>
                                    </div>
                                    <div className="text-center">
                                        <div className="flex items-center gap-1 text-slate-600 font-bold text-sm">
                                            <Clock size={14} className="text-[#7a0000]" />
                                            {appt.time}
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                                            appt.status === 'Waiting' ? 'bg-orange-50 text-orange-600 border-orange-100' : 'bg-blue-50 text-blue-600 border-blue-100'
                                        }`}>
                                            {appt.status}
                                        </span>
                                        <button className="text-slate-300 hover:text-slate-600 transition-colors">
                                            <MoreHorizontal size={20} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Side Section: Notifications / Quick Tools */}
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

            <style dangerouslySetInnerHTML={{ __html: `
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                }
                .animate-bounce-slow { animation: bounce-slow 5s ease-in-out infinite; }
            `}} />
        </AuthenticatedLayout>
    );
}