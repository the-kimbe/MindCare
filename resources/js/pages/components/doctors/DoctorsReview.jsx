import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage, Link } from '@inertiajs/react';
import { 
    ArrowLeft, 
    Star, 
    Calendar, 
    Mail, 
    Award, 
    MessageSquare, 
    Clock 
} from 'lucide-react';
import ClientReview from './ClientReview';
import BookingModal from '@/Components/BookingModal';

export default function DoctorsReview() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { doctor } = usePage().props;

    // Helper to render stars based on rating
    const renderStars = (rating) => {
        return [...Array(5)].map((_, i) => (
            <Star 
                key={i} 
                size={16} 
                className={i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} 
            />
        ));
    };

    return (
        <AuthenticatedLayout>
            <Head title={`Dr. ${doctor.user?.name} - Profile`} />

            <div className="py-8 px-4 sm:px-6 max-w-6xl mx-auto">
                {/* Breadcrumb Navigation */}
                <Link
                    href="/consultations"
                    className="group inline-flex items-center gap-2 text-slate-500 hover:text-[#7a0000] transition-colors mb-8"
                >
                    <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                    <span className="font-medium">Back to Specialists</span>
                </Link>

                {/* Main Profile Header */}
                <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-50">
                    <div className="grid md:grid-cols-12 gap-0">
                        
                        {/* Left: Aesthetic Image Section */}
                        <div className="md:col-span-5 relative h-[400px] md:h-auto">
                            <img
                                src={doctor.profile_photo_url || `https://ui-avatars.com/api/?name=${doctor.user?.name}&background=7a0000&color=fff&size=512`}
                                alt={doctor.user?.name}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                            <div className="absolute bottom-6 left-6 md:hidden">
                                <h2 className="text-white text-3xl font-bold">Dr. {doctor.user?.name}</h2>
                                <p className="text-white/90 font-medium">{doctor.specialization}</p>
                            </div>
                        </div>

                        {/* Right: Detailed Info Section */}
                        <div className="md:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                            <div className="hidden md:block">
                                <span className="inline-block px-4 py-1.5 rounded-full bg-red-50 text-[#7a0000] text-xs font-bold uppercase tracking-widest mb-4">
                                    Verified Specialist
                                </span>
                                <h2 className="text-4xl font-extrabold text-slate-900 leading-tight">
                                    Dr. {doctor.user?.name}
                                </h2>
                                <p className="text-xl text-[#7a0000] font-semibold mt-2">
                                    {doctor.specialization}
                                </p>
                            </div>

                            {/* Stats Bar */}
                            <div className="flex flex-wrap gap-6 mt-8 pb-8 border-b border-slate-100">
                                <div className="flex items-center gap-2">
                                    <div className="bg-yellow-50 p-2 rounded-lg">
                                        <Star size={20} className="text-yellow-500 fill-yellow-500" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">4.8 Rating</p>
                                        <p className="text-xs text-slate-500">Out of 50+ reviews</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="bg-blue-50 p-2 rounded-lg">
                                        <Award size={20} className="text-blue-600" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">{doctor.experience_years} Years</p>
                                        <p className="text-xs text-slate-500">Experience</p>
                                    </div>
                                </div>
                            </div>

                            {/* Bio & Contact */}
                            <div className="mt-8 space-y-4">
                                <p className="text-slate-600 leading-relaxed italic text-lg">
                                    "{doctor.bio || 'Dedicated to providing high-quality healthcare and personalized treatment plans for every patient.'}"
                                </p>
                                
                                <div className="flex items-center gap-3 text-slate-500 pt-2">
                                    <Mail size={18} className="text-[#7a0000]" />
                                    <span className="text-sm font-medium">{doctor.user?.email}</span>
                                </div>
                            </div>

                            {/* Action Button */}
                            <div className="mt-10">
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="w-full md:w-auto flex items-center justify-center gap-3 bg-[#7a0000] hover:bg-[#5a0000] text-white px-10 py-4 rounded-2xl font-bold transition-all hover:shadow-lg hover:shadow-red-900/20 active:scale-95"
                                >
                                    <Calendar size={20} />
                                    Book Consultation
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reviews Section Header */}
                <div className="mt-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100">
                            <MessageSquare size={24} className="text-[#7a0000]" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800">Patient Feedback</h3>
                    </div>
                    <p className="text-slate-500 font-medium">Showing latest reviews</p>
                </div>

                {/* Reviews Grid */}
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {(doctor.reviews && doctor.reviews.length > 0 ? doctor.reviews : [
                        { id: 1, client_name: 'Aiczee Hernandez', rating: 5, comment: 'Exceptional care and very attentive to details.' },
                        { id: 2, client_name: 'Jasfer Monton', rating: 4, comment: 'Professional staff and timely consultation.' },
                        { id: 3, client_name: 'Kimberly Macatangay', rating: 5, comment: 'Highly recommended for anyone needing specialized care.' },
                        { id: 4, client_name: 'Bob Lee', rating: 4, comment: 'A very knowledgeable and patient-focused doctor.' },
                    ]).map((review) => (
                        <div key={review.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                             <div className="flex items-center gap-1 mb-3">
                                {renderStars(review.rating)}
                            </div>
                            <p className="text-slate-600 text-sm leading-relaxed mb-4 italic">
                                "{review.comment}"
                            </p>
                            <div className="flex items-center gap-3 pt-4 border-t border-slate-50">
                                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-[#7a0000]">
                                    {review.client_name.charAt(0)}
                                </div>
                                <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                                    {review.client_name}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                <BookingModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    doctor={doctor}
                />
            </div>
        </AuthenticatedLayout>
    );
}