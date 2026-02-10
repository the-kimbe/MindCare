import { Inertia } from '@inertiajs/inertia';
import React from 'react';
import { Clock, MoreHorizontal } from 'lucide-react';

export default function DoctorUpcomingAppointments({ todayAppointments = [] }) {

  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'waiting':
        return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'upcoming':
        return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'confirmed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'completed':
        return 'bg-gray-100 text-gray-600 border-gray-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  const markComplete = (id) => {
    if (confirm('Mark this appointment as completed?')) {
      Inertia.post(route('doctor.appointments.complete', id));
    }
  };

  return (
    <div className="lg:col-span-2 space-y-4">
      <div className="flex items-center justify-between px-2">
        <h2 className="text-xl font-bold text-slate-800 italic">Today's Appointments</h2>
        <button className="text-[#7a0000] text-sm font-bold hover:underline">
          View Full Calendar
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        {todayAppointments.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            No appointments for today.
          </div>
        ) : (
          todayAppointments.map((appt, i) => (
            <div
              key={appt.id}
              className={`flex items-center justify-between p-6 hover:bg-slate-50 transition-colors ${i !== todayAppointments.length - 1 ? 'border-b border-slate-50' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-50 text-[#7a0000] rounded-xl flex items-center justify-center font-black">
                  {appt.client?.name?.charAt(0) || 'U'}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">
                    {appt.client?.name || appt.name}
                  </h4>
                  <p className="text-xs text-slate-400 font-medium">
                    {appt.type || 'Consultation'}
                  </p>
                </div>
              </div>

              <div className="text-center">
                <div className="flex items-center gap-1 text-slate-600 font-bold text-sm">
                  <Clock size={14} className="text-[#7a0000]" />
                  {appt.time}
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${getStatusStyles(appt.status)}`}
                >
                  {appt.status}
                </span>
                {appt.status.toLowerCase() !== 'completed' && (
                  <button
                    onClick={() => markComplete(appt.id)}
                    className="text-green-500 hover:text-green-700 text-xs font-bold"
                  >
                    Complete
                  </button>
                )}
                <button className="text-slate-300 hover:text-slate-600 transition-colors">
                  <MoreHorizontal size={20} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
