import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function DoctorDashboard() {
    return (
        <AuthenticatedLayout>
            <Head title="Doctor Dashboard" />
            <h1 className="text-2xl font-bold">Welcome, Doctor!</h1>
            <p>Here you can see your booked consultations and manage your availability.</p>
        </AuthenticatedLayout>
    );
}
