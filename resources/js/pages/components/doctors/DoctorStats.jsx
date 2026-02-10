import React, { useMemo } from 'react';
import { usePage } from '@inertiajs/react';
import {
    Users,
    CalendarCheck,
    Clock,
    TrendingUp,
} from 'lucide-react';

export default function DoctorStats() {
    const { auth } = usePage().props;

    const appointments = auth?.user?.appointments || [];

    const stats = useMemo(() => {
        const totalClients = new Set(appointments.map(a => a.client_id)).size;
        const totalAppointments = appointments.length;
        const today = new Date().toISOString().split('T')[0];
        const todayAppointments = appointments.filter(a => a.date === today).length;
        const pendingAppointments = appointments.filter(a => a.status === 'pending').length;

        return [
            { label: 'Total Clients', value: totalClients, color: 'bg-blue-500', icon: <Users /> },
            { label: 'Total Appointments', value: totalAppointments, color: 'bg-green-500', icon: <CalendarCheck /> },
            { label: 'Pending Appointments', value: pendingAppointments, color: 'bg-red-500', icon: <TrendingUp /> },
        ];
    }, [appointments]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
                <div
                    key={i}
                    className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm flex items-center gap-5"
                >
                    <div className={`${stat.color} p-4 rounded-2xl text-white shadow-lg`}>
                        {React.cloneElement(stat.icon, { size: 28 })}
                    </div>
                    <div>
                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                            {stat.label}
                        </p>
                        <h3 className="text-3xl font-black text-slate-800">{stat.value}</h3>
                    </div>
                </div>
            ))}
        </div>
    );
}
