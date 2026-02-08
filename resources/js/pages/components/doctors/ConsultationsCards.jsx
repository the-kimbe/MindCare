import React from 'react';
import { ChevronRight, Clock } from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function ConsultationsCards({ doctor }) {
    console.log(doctor);

    return (
        <div className="bg-white rounded-2xl p-5 shadow-md border border-gray-200 hover:shadow-lg transition-all flex flex-col justify-between">
            {/* Profile Image & Name */}
            <div className="flex items-center gap-4 mb-4">
                <img
                    src={
                        doctor.profile_photo ||
                        `https://ui-avatars.com/api/?name=${doctor.name}&background=f3f0ff&color=7a0000`
                    }
                    alt={doctor.name}
                    className="w-20 h-20 rounded-xl object-cover"
                />
                <div>
                    <h3 className="text-xl font-bold text-gray-800"> Dr. {doctor.user?.name}</h3>
                    <p className="text-sm text-[#7a0000] font-semibold uppercase">
                        {doctor.specialization}
                    </p>
                    <p className="text-gray-500 text-sm mb-4 flex mt-1 items-center gap-1">
                        <Clock className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">{doctor.experience_years} years</span>
                    </p>
                </div>
            </div>

            <p className="text-gray-600 text-sm mb-2">{doctor.bio}</p>

            <Link
                  href={route('doctorsReview', {doctor: doctor.id})}
                className="mt-auto flex items-center justify-center gap-2 bg-[#7a0000] text-white px-4 py-2 rounded-xl font-semibold hover:bg-[#5a0000] transition-colors"
            >
                Book Now <ChevronRight className="w-4 h-4" />
            </Link>
        </div>
    );
}
