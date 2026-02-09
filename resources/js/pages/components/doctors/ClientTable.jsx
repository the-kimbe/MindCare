import React from 'react'
import {
    User,
    Stethoscope,
    Clock,
    FileText,
    Camera,
    Users,
    Calendar,
    ChevronRight
} from 'lucide-react';

export default function ClientTable() {
    const recentClients = [
        { id: 1, name: 'John Doe', status: 'Completed', date: '2024-05-20' },
        { id: 2, name: 'Jane Smith', status: 'Pending', date: '2024-05-21' },
        { id: 3, name: 'Robert Brown', status: 'In Progress', date: '2024-05-21' },
        { id: 4, name: 'Alice Wilson', status: 'Completed', date: '2024-05-22' },
    ];
    return (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Users className="text-[#7a0000]" size={24} />
                    <h2 className="text-xl font-bold text-slate-800">Recent Clients</h2>
                </div>
                <button className="text-sm font-semibold text-[#7a0000] hover:underline flex items-center gap-1">
                    View all <ChevronRight size={16} />
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50">
                            <th className="px-8 py-4 text-sm font-semibold text-slate-600 uppercase tracking-wider">Client Name</th>
                            <th className="px-8 py-4 text-sm font-semibold text-slate-600 uppercase tracking-wider">Date</th>
                            <th className="px-8 py-4 text-sm font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                            <th className="px-8 py-4 text-sm font-semibold text-slate-600 uppercase tracking-wider text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {recentClients.map((client) => (
                            <tr key={client.id} className="hover:bg-slate-50/50 transition">
                                <td className="px-8 py-5 font-medium text-slate-800">{client.name}</td>
                                <td className="px-8 py-5 text-slate-500">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={14} />
                                        {client.date}
                                    </div>
                                </td>
                                <td className="px-8 py-5">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${client.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                        client.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                            'bg-blue-100 text-blue-700'
                                        }`}>
                                        {client.status}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <button className="text-slate-400 hover:text-[#7a0000] transition">
                                        Details
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
