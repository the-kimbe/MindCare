import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link } from '@inertiajs/react';
import { ArrowLeft, Star } from 'lucide-react';
import ClientReview from './ClientReview';

export default function DoctorsReview() {
    const { doctor } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Doctor Review" />

            <div className=" py-4 px-6">

                {/* Back Button */}
                <Link
                    href="/consultations"
                    className="flex items-center gap-2 text-[#7a0000] hover:text-gray-900 mb-6"
                >
                    <ArrowLeft size={18} />
                    Back to Doctors
                </Link>

                {/* Doctor Card */}
                <div className="bg-white rounded-2xl shadow-md p-8 grid md:grid-cols-2 gap-8">

                    {/* LEFT — Profile */}
                    <div className="flex flex-col items-center text-center border-b md:border-b-0 md:border-r pb-6 md:pb-0 md:pr-6">
                        <img
                            src={doctor.profile_photo}
                            alt={doctor.user.name}
                            className="w-36 h-36 rounded-full object-cover shadow"
                        />

                        <h2 className="mt-4 text-xl font-bold">
                            Dr. {doctor.user.name}
                        </h2>

                        <p className="text-gray-500">
                            {doctor.specialization}
                        </p>

                        {/* Fake Rating UI */}
                        <div className="flex items-center gap-1 mt-2 text-yellow-500">
                            <Star size={18} fill="currentColor" />
                            <Star size={18} fill="currentColor" />
                            <Star size={18} fill="currentColor" />
                            <Star size={18} fill="currentColor" />
                            <Star size={18} />
                            <span className="text-gray-600 ml-2 text-sm">
                                4.0 Rating
                            </span>
                        </div>
                        <Link
                            href={`/book-consultation/${doctor.id}`}
                            className="inline-block mt-4 bg-[#7a0000] hover:bg-[#5a0000] text-white px-6 py-3 rounded-xl font-semibold transition"
                        >
                            Book Consultation
                        </Link>
                    </div>

                    {/* RIGHT — Info */}
                    <div className="space-y-6 flex flex-col justify-between">

                        {/* Experience */}
                        <div>
                            <h3 className="font-semibold text-gray-800">
                                Years of Experience
                            </h3>
                            <p className="text-gray-600">
                                {doctor.experience_years} years in medical practice
                            </p>
                        </div>

                        {/* Bio */}
                        <div>
                            <h3 className="font-semibold text-gray-800">
                                About the Doctor
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {doctor.bio}
                            </p>
                        </div>

                        {/* Contact */}
                        <div>
                            <h3 className="font-semibold text-gray-800">
                                Contact
                            </h3>
                            <p className="text-gray-600">
                                {doctor.user.email}
                            </p>
                        </div>

                    </div>

                </div>
                <h3 className="font-semibold text-[#7a0000] mt-6 mb-4 text-2xl ">Patient Reviews</h3>
                <div className="grid md:grid-cols-4 gap-4">
                    {(doctor.reviews && doctor.reviews.length > 0 ? doctor.reviews : [
                        { id: 1, client_name: 'John Doe', client_avatar: '', rating: 5, comment: 'Great doctor!' },
                        { id: 2, client_name: 'Jane Smith', client_avatar: '', rating: 4, comment: 'Very professional.' },
                        { id: 3, client_name: 'Jane Smith', client_avatar: '', rating: 4, comment: 'Very professional.' },
                        { id: 3, client_name: 'Jane Smith', client_avatar: '', rating: 4, comment: 'Very professional.' },
                          { id: 1, client_name: 'John Doe', client_avatar: '', rating: 5, comment: 'Great doctor!' },
                        { id: 2, client_name: 'Jane Smith', client_avatar: '', rating: 4, comment: 'Very professional.' },
                        { id: 3, client_name: 'Jane Smith', client_avatar: '', rating: 4, comment: 'Very professional.' },
                        { id: 3, client_name: 'Jane Smith', client_avatar: '', rating: 4, comment: 'Very professional.' },
                    ]).map((review) => (
                        <ClientReview key={review.id} review={review} />
                    ))}
                </div>



            </div>
        </AuthenticatedLayout>
    );
}
