import React, { useState, useMemo } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DoctorCard from '../components/doctors/DoctorCard';

export default function Consultations() {
  // Fallback to empty array if doctors is undefined
  const { doctors: rawDoctors = [] } = usePage().props;

  const [searchTerm, setSearchTerm] = useState('');

  const filteredDoctors = useMemo(() => {
    if (!searchTerm) return rawDoctors;

    return rawDoctors.filter((doctor) => {
      const name = doctor.user?.name?.toLowerCase() || '';
      const specialization = doctor.specialization?.toLowerCase() || '';
      return (
        name.includes(searchTerm.toLowerCase()) ||
        specialization.includes(searchTerm.toLowerCase())
      );
    });
  }, [searchTerm, rawDoctors]);

  return (
    <AuthenticatedLayout>
      <Head title="Consultations" />

      <div className="max-w-[1200px] mx-auto mt-10">
        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by doctor name or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#7a0000]"
          />
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={{
                  name: doctor.user?.name,
                  specialty: doctor.specialization,
                  experience: doctor.experience_years,
                  image: doctor.profile_photo,
                  rating: "4.9",
                  fee: "500",
                }}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 mt-10">
              No doctors found.
            </p>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}
