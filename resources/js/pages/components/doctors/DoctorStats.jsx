import React from 'react';
export default function DoctorStats({ stats }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
