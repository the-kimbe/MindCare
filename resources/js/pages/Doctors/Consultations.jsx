import React, { useState, useMemo } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ConsultationsCards from '../components/doctors/ConsultationsCards';

export default function Consultations() {
  const { doctors: rawDoctors = [] } = usePage().props;
  const [searchTerm, setSearchTerm] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('all');

  // Sort doctors by newest first
  const sortedDoctors = useMemo(() => {
    return [...rawDoctors].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at)
    );
  }, [rawDoctors]);

  // Filter doctors by search term and specialization
  const filteredDoctors = useMemo(() => {
    return sortedDoctors.filter((doctor) => {
      const name = doctor.user?.name?.toLowerCase() || '';
      const specialization = doctor.specialization?.toLowerCase() || '';

      const matchesSearch =
        name.includes(searchTerm.toLowerCase()) ||
        specialization.includes(searchTerm.toLowerCase());

      const matchesSpecialization =
        specializationFilter.toLowerCase() === 'all'
          ? true
          : specialization === specializationFilter.toLowerCase();

      return matchesSearch && matchesSpecialization;
    });
  }, [searchTerm, specializationFilter, sortedDoctors]);

  // Get unique specializations for the dropdown
  const specializations = useMemo(() => {
    const specs = rawDoctors.map((d) => d.specialization);
    return ['all', ...new Set(specs)];
  }, [rawDoctors]);

  return (
    <AuthenticatedLayout>
      <Head title="Consultations" />

      <div className="mt-1 ">
        {/* Search Bar and Filter */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Search by doctor name or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#7a0000]"
          />

          <select
            value={specializationFilter}
            onChange={(e) => setSpecializationFilter(e.target.value)}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#7a0000]"
          >
            {specializations.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doctor) => (
              <ConsultationsCards
                key={doctor.id}
                doctor={doctor}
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
