import React from 'react';
import { Star, MapPin, Clock, ChevronRight } from 'lucide-react';
export default function DoctorCard({ doctor }) {
    return (
        <div className="bg-white rounded-[2rem] p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex flex-col sm:flex-row gap-5">

                <div className="relative">
                    <img
                        src={
                            doctor.image
                                ? doctor.image
                                : `https://ui-avatars.com/api/?name=${doctor.name}&background=f3f0ff&color=7a0000`
                        }
                        alt={doctor.name}
                        className="w-24 h-24 rounded-2xl object-cover"
                    />

                </div>

                <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-xl font-bold text-slate-800">{doctor.name}</h3>
                            <p className="text-[#7a0000] font-semibold text-sm uppercase tracking-wide">
                                {doctor.specialty}
                            </p>
                        </div>
                        <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500 mr-1" />
                            <span className="text-sm font-bold text-yellow-700">{doctor.rating}</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-slate-500">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-slate-400" />
                            {doctor.experience} years experiences
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-slate-400" />
                            Available Today
                        </div>
                    </div>


                </div>
            </div>
        </div>
    );
}