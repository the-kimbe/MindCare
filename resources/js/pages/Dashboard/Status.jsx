import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Trash2, Search, Calendar, Clock, CheckCircle2, AlertCircle, XCircle } from 'lucide-react';
import { Inertia } from '@inertiajs/inertia';
import DeleteModal from '@/Components/DeleteModal';
import { useToast } from '@/context/ToastContext';

export default function Status({ appointments }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all');
    const [showModal, setShowModal] = useState(false);
    const [appointmentToDelete, setAppointmentToDelete] = useState(null);
    const { success, error } = useToast();

    const getAppointmentDateTime = (appt) => new Date(`${appt.date} ${appt.time}`);

    const filteredAppointments = appointments
        .filter((appt) => {
            const matchesSearch =
                appt.doctor.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                appt.status.toLowerCase().includes(searchTerm.toLowerCase());
            return filter === 'all' ? matchesSearch : matchesSearch && appt.status.toLowerCase() === filter;
        })
        .sort((a, b) => getAppointmentDateTime(a) - getAppointmentDateTime(b));

    const getStatusStyles = (status) => {
        switch (status.toLowerCase()) {
            case 'pending':
                return { bg: 'bg-yellow-50', text: 'text-yellow-700', border: 'border-yellow-100', icon: <AlertCircle size={16} /> };
            case 'confirmed':
                return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', icon: <CheckCircle2 size={16} /> };
            case 'cancelled':
                return { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-100', icon: <XCircle size={16} /> };
            default:
                return { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-100', icon: <AlertCircle size={16} /> };
        }
    };

    // Open modal
    const handleDeleteClick = (appt) => {
        setAppointmentToDelete(appt);
        setShowModal(true);
    };

    // Confirm deletion
    const handleConfirmDelete = () => {
        if (!appointmentToDelete) return;

        Inertia.delete(route('appointments.destroy', appointmentToDelete.id), {
            onSuccess: () => {
                success('Appointment deleted successfully!');
                setShowModal(false);
                setAppointmentToDelete(null);
            },
            onError: () => {
                error('Failed to delete appointment.');
                setShowModal(false);
            },
        });
    };

    return (
        <AuthenticatedLayout>
            <Head title="Appointment Status" />

            <div className="space-y-8 pb-10 w-full">
                {/* Header */}
                <div className="relative bg-slate-900 rounded-[3rem] p-8 md:p-12 overflow-hidden shadow-2xl border border-white/5 w-full max-w-full">
                    <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-[#7a0000] rounded-full blur-[100px] opacity-30"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 w-full">
                        <div className="text-white space-y-4 md:w-2/3 w-full">
                            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                                Consultation <br />
                                <span className="text-[#7a0000]">Track Records</span>
                            </h1>
                            <p className="text-slate-400 max-w-md">
                                Monitor the real-time progress of your sessions. Stay updated with your healthcare journey.
                            </p>
                            <div className="relative mt-6 w-full max-w-full md:max-w-lg">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search by doctor or status..."
                                    className="w-full bg-white/10 border border-white/20 rounded-2xl py-3 pl-12 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 backdrop-blur-md transition-all"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                                className="bg-slate-900 border border-slate-600 text-white rounded-xl px-4 py-2 text-sm font-semibold shadow-sm focus:outline-none"
                            >
                                <option value="all">All</option>
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="cancelled">Cancelled</option>
                            </select>
                        </div>
                        <div className="md:w-1/3 flex justify-center md:justify-end w-full">
                            <img
                                src="/assets/12.png"
                                alt="3D Doctor"
                                className="w-80 h-auto drop-shadow-[0_20px_20px_rgba(122,0,0,0.5)] animate-float"
                            />
                        </div>
                    </div>
                </div>

                {/* Appointments */}
                <div className="space-y-4 w-full">
                    <div className="flex items-center justify-between px-2">
                        <h2 className="text-xl font-bold text-slate-800">Recent Appointments</h2>
                        <span className="text-sm text-slate-500 font-medium">
                            Showing {filteredAppointments.length} sessions
                        </span>
                    </div>

                    {filteredAppointments.length === 0 ? (
                        <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-100 shadow-sm w-full">
                            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="text-slate-300" size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-800">No appointments found</h3>
                            <p className="text-slate-500">Try searching with a different name or keyword.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                            {filteredAppointments.map((appt) => {
                                const style = getStatusStyles(appt.status);
                                return (
                                    <div key={appt.id} className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden w-full">
                                        <div className={`absolute left-0 top-0 bottom-0 w-2 ${style.bg.replace('50', '600')}`}></div>

                                        {/* Trash icon */}
                                        <button
                                            onClick={() => handleDeleteClick(appt)}
                                            className="absolute top-4 right-4 text-rose-600 hover:text-rose-800 transition-colors"
                                            title="Delete Appointment"
                                        >
                                            <Trash2 size={20} />
                                        </button>

                                        <div className="flex justify-between items-start mb-6 pl-2">
                                            <div className="flex items-center gap-4">
                                                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center overflow-hidden">
                                                    <img
                                                        src={
                                                            appt.doctor.profile_photo
                                                                ? `/storage/${appt.doctor.profile_photo}`
                                                                : `https://ui-avatars.com/api/?name=${encodeURIComponent(appt.doctor.user.name)}&background=f3f0ff&color=7a0000`
                                                        }
                                                        alt={`Dr. ${appt.doctor.user.name}`}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div>
                                                    <h3 className="text-lg font-black text-slate-800">Dr. {appt.doctor.user.name}</h3>
                                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">
                                                        {appt.doctor.specialization || 'No specialization'}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className={`flex items-center gap-1.5 mr-5 px-3 py-1.5 rounded-full border ${style.bg} ${style.text} ${style.border} text-xs font-bold uppercase tracking-tighter`}>
                                                {style.icon}
                                                {appt.status}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 pl-2">
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <Calendar size={16} className="text-[#7a0000]" />
                                                <span className="text-sm font-medium">{appt.date}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-slate-600">
                                                <Clock size={16} className="text-[#7a0000]" />
                                                <span className="text-sm font-medium">{appt.time}</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* Delete Modal */}
            <DeleteModal
                isOpen={showModal}
                onCancel={() => setShowModal(false)}
                onConfirm={handleConfirmDelete}
            />
        </AuthenticatedLayout>
    );
}
