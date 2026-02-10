import React from 'react';
import { useForm, usePage, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import {
    User,
    Stethoscope,
    Clock,
    FileText,
    Camera,
} from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function DoctorProfile() {
    const { auth, doctor } = usePage().props;

    const { success, error } = useToast();

    const { data, setData, post, processing, errors } = useForm({
        specialization: doctor?.specialization || '',
        bio: doctor?.bio || '',
        experience_years: doctor?.experience_years || '',
        profile_photo: null,
    });

    const submit = (e) => {
        e.preventDefault();
        const isChanged =
            data.specialization !== doctor?.specialization ||
            data.bio !== doctor?.bio ||
            data.experience_years !== doctor?.experience_years ||
            data.profile_photo !== null; // new photo selected

        if (!isChanged) {
            return error('No changes detected. Nothing to update.'); 
        }

        const formData = new FormData();
        formData.append('specialization', data.specialization);
        formData.append('bio', data.bio);
        formData.append('experience_years', data.experience_years);
        if (data.profile_photo) {
            formData.append('profile_photo', data.profile_photo);
        }

        post(route('doctor.profile.update'), {
            data: formData,
            forceFormData: true,
            onSuccess: () => {
                success('Profile updated successfully!');
            },
            onError: () => {
                error('Failed to update profile. Please check the inputs.');
            },
        });
    };



    return (
        <AuthenticatedLayout>
            <Head title="Doctor Profile" />

            <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    <div className="lg:col-span-1 bg-white rounded-3xl shadow-sm border border-slate-100 p-8 flex flex-col items-center text-center">
                        <div className="relative group">
                            <img
                                src={
                                    data.profile_photo
                                        ? URL.createObjectURL(data.profile_photo)
                                        : doctor?.profile_photo
                                            ? `/storage/${doctor.profile_photo}`
                                            : 'https://via.placeholder.com/150'
                                }
                                className="w-40 h-40 rounded-full object-cover border-4 border-slate-50 shadow-md"
                                alt="Profile"
                            />
                            <label className="absolute bottom-2 right-2 bg-[#7a0000] p-2 rounded-full text-white cursor-pointer hover:scale-110 transition shadow-lg">
                                <Camera size={20} />
                                <input
                                    type="file"
                                    className="hidden"
                                    onChange={(e) => setData('profile_photo', e.target.files[0])}
                                />
                            </label>
                        </div>

                        <h2 className="mt-6 text-xl font-bold text-slate-800">Dr. {auth.user.name}</h2>
                        <p className="text-slate-500 flex items-center gap-2 mt-1">
                            <Stethoscope size={16} /> {doctor?.specialization || 'Not specified'}
                        </p>
                        <p>Dedicated to providing excellence with a focus on evidence-based treatment and patient safety. With 10 years of clinical experience, my goal is to maintain the highest standards of medical integrity while fostering a supportive environment for every patient under my care. Committed to continuous learning and the advancement of healthcare delivery.</p>
                    </div>

                    <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                        <div className="flex items-center gap-2 mb-6 text-slate-800">
                            <User className="text-[#7a0000]" size={24} />
                            <h1 className="text-2xl font-bold">Professional Details</h1>
                        </div>

                        <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-1">
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <Stethoscope size={16} /> Specialization
                                </label>
                                <input
                                    type="text"
                                    value={data.specialization}
                                    onChange={(e) => setData('specialization', e.target.value)}
                                    className="w-full border-slate-200 rounded-xl p-3 focus:ring-[#7a0000] focus:border-[#7a0000]"
                                />
                                {errors.specialization && <p className="text-red-500 text-xs mt-1">{errors.specialization}</p>}
                            </div>

                            <div className="md:col-span-1">
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <Clock size={16} /> Years of Experience
                                </label>
                                <input
                                    type="number"
                                    value={data.experience_years}
                                    onChange={(e) => setData('experience_years', e.target.value)}
                                    className="w-full border-slate-200 rounded-xl p-3 focus:ring-[#7a0000] focus:border-[#7a0000]"
                                />
                                {errors.experience_years && <p className="text-red-500 text-xs mt-1">{errors.experience_years}</p>}
                            </div>

                            <div className="md:col-span-2">
                                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                                    <FileText size={16} /> Professional Bio
                                </label>
                                <textarea
                                    value={data.bio}
                                    onChange={(e) => setData('bio', e.target.value)}
                                    className="w-full border-slate-200 rounded-xl p-3 focus:ring-[#7a0000] focus:border-[#7a0000]"
                                    rows={3}
                                />
                                {errors.bio && <p className="text-red-500 text-xs mt-1">{errors.bio}</p>}
                            </div>

                            <div className="md:col-span-2 pt-2">
                                <button
                                    disabled={processing}
                                    className="bg-[#7a0000] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#5a0000] transition-all shadow-md disabled:opacity-50"
                                >
                                    {processing ? 'Saving...' : 'Update Profile'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

            </div>
        </AuthenticatedLayout>
    );
}