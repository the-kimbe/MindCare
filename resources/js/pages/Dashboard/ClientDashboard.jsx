import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import Banner from '../components/dashboard/Banner';
import OverView from '../components/dashboard/OverView';
import Categories from '../components/dashboard/Categories';
import DoctorCard from '../components/doctors/DoctorCard';
import { Link } from '@inertiajs/react';

export default function ClientDashboard() {
    const { auth, doctors } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Client Dashboard" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 max-w-[1600px] mx-auto">

                <div className="lg:col-span-2 w-full">
                    <Banner user={auth.user} />

                    <Categories />
                </div>

                <div className="lg:col-span-1 w-full mr-8 ">
                    <OverView />
                </div>

                <div className="lg:col-span-3 flex  items-center gap-2 mt-7">

                    <h1 className='text-3xl font-bold '>Psychologists</h1>

                    <Link
                        href={route('consultations')}
                        className="text-[#7a0000] mt-1 ml-1 font-semibold hover:underline"
                    >
                        See More →
                    </Link>
                </div>

                <div className="lg:col-span-3 grid md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {doctors?.map((doctor) => (
                        <DoctorCard
                            key={doctor.id}
                            doctor={{
                                name: doctor.user?.name,
                                specialty: doctor.specialization,
                                experience: doctor.experience_years,
                                image: doctor.profile_photo_url,
                                rating: "4.9",
                                fee: "500"
                            }}
                        />
                    ))}
                </div>




            </div>
        </AuthenticatedLayout>
    );
}