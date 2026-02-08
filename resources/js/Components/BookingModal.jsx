import React, { useState } from 'react';
import { Inertia } from '@inertiajs/inertia';
import useToast from '@/hooks/useToast'; // import the hook

export default function BookingModal({ isOpen, onClose, doctor }) {
    const [form, setForm] = useState({
        name: '',
        email: '',
        date: '',
        time: '',
    });
    const [errors, setErrors] = useState({});

    const { success, error } = useToast();

    if (!isOpen) return null;

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' });
    };

    const validateForm = () => {
        const newErrors = {};

        if (!form.name.trim()) newErrors.name = 'Name is required.';
        if (!form.email.trim()) newErrors.email = 'Email is required.';
        else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Email is invalid.';
        if (!form.date) newErrors.date = 'Date is required.';
        else if (new Date(form.date) < new Date().setHours(0, 0, 0, 0))
            newErrors.date = 'Date cannot be in the past.';
        if (!form.time) newErrors.time = 'Time is required.';

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            error('Please fix the errors in the form.');
            return;
        }

        Inertia.post(
            '/appointments',
            { doctor_id: doctor.id, ...form },
            {
                preserveScroll: true,
                preserveState: true,
                onSuccess: () => {
                    success('Appointment booked successfully!');
                    onClose();
                    setForm({ name: '', email: '', date: '', time: '' });
                    setErrors({});
                },

                onError: (serverErrors) => {
                    const formattedErrors = {};
                    for (const key in serverErrors) {
                        if (serverErrors[key].length > 0) {
                            formattedErrors[key] = serverErrors[key][0];
                        }
                    }
                    setErrors(formattedErrors);
                    error('Failed to book appointment. Please check your input.');
                },
            }
        );
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8 relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-gray-900 text-lg font-bold"
                >
                    ✕
                </button>

                <h2 className="text-xl font-bold mb-4">
                    Book Appointment with Dr. {doctor.user.name}
                </h2>

                <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                    {/* Name */}
                    <label className="flex flex-col text-gray-700">
                        Your Name
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            className={`mt-1 p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 ${errors.name ? 'focus:ring-red-500' : 'focus:ring-[#7a0000]'
                                }`}
                        />
                        {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
                    </label>

                    {/* Email */}
                    <label className="flex flex-col text-gray-700">
                        Your Email
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className={`mt-1 p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 ${errors.email ? 'focus:ring-red-500' : 'focus:ring-[#7a0000]'
                                }`}
                        />
                        {errors.email && <span className="text-red-500 text-sm">{errors.email}</span>}
                    </label>

                    {/* Date */}
                    <label className="flex flex-col text-gray-700">
                        Date
                        <input
                            type="date"
                            name="date"
                            value={form.date}
                            onChange={handleChange}
                            className={`mt-1 p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 ${errors.date ? 'focus:ring-red-500' : 'focus:ring-[#7a0000]'
                                }`}
                        />
                        {errors.date && <span className="text-red-500 text-sm">{errors.date}</span>}
                    </label>

                    {/* Time */}
                    <label className="flex flex-col text-gray-700">
                        Time
                        <input
                            type="time"
                            name="time"
                            value={form.time}
                            onChange={handleChange}
                            className={`mt-1 p-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 ${errors.time ? 'focus:ring-red-500' : 'focus:ring-[#7a0000]'
                                }`}
                        />
                        {errors.time && <span className="text-red-500 text-sm">{errors.time}</span>}
                    </label>

                    <button
                        type="submit"
                        className="mt-2 bg-[#7a0000] hover:bg-[#5a0000] text-white px-4 py-2 rounded-xl font-semibold transition"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
}
