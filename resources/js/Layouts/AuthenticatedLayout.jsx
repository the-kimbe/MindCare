import { Link, usePage, } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';
import { FaSignOutAlt, FaHome, FaUserMd, FaCog, FaUser, FaInfoCircle, FaChartLine, FaCalendarAlt } from 'react-icons/fa';
import { useEffect } from 'react';
import { useToast } from '@/context/ToastContext';
import DeleteModal from '@/Components/DeleteModal';
import { useState } from 'react';


export default function AuthenticatedLayout({ children }) {
    const { auth, flash } = usePage().props;
    const { success, error } = useToast();
    const [logoutModal, setLogoutModal] = useState(false);


    const logoutQuery = new URLSearchParams(window.location.search).get('logout');

    useEffect(() => {
        if (logoutQuery === 'success') {
            success('Logged out successfully!');
        }
    }, [logoutQuery]);

    useEffect(() => {
        if (window.location.pathname === '/doctor/appointments') return;
        if (window.location.pathname === '/doctor/profile') return;

        if (flash?.success) {
            success(flash.success);
        }

        if (flash?.error) {
            error(flash.error);
        }


    }, [flash?.success, flash?.error]);

    const handleLogout = () => {
         success('Logging out...');
        Inertia.post(route('logout'));
    };



    return (
        <div className="flex min-h-screen bg-gray-100">

            <aside className="w-64 bg-white shadow-lg flex flex-col fixed h-screen p-5">

                <h1 className="text-2xl font-bold mb-8 text-[#7a0000] flex items-center gap-2">
                    MindCare
                </h1>

                <div className='text-lg mt-5'>
                    {auth.user.role === 'doctor' ? (
                        <>
                            <Link href={route('doctor.dashboard')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaHome className='text-[#7a0000]' />  Dashboard
                            </Link>

                            <Link href={route('doctor.appointments')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaCalendarAlt className='text-[#7a0000]' />  Appointment
                            </Link>

                            <Link href={route('doctor.profile')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaUser className='text-[#7a0000]' />  Profile
                            </Link>
                            
                            <Link href={route('profile.edit')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaCog className='text-[#7a0000]' />  Account Setting
                            </Link>


                        </>
                    ) : (
                        <>
                            <Link href={route('dashboard')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaHome className='text-[#7a0000]' /> Dashboard
                            </Link>
                            <Link href={route('consultations')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaUserMd className='text-[#7a0000]' /> Consultations
                            </Link>
                            <Link href={route('status')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaChartLine className='text-[#7a0000]' /> Status
                            </Link>
                            <Link href={route('about')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaInfoCircle className='text-[#7a0000]' /> About
                            </Link>
                            <Link href={route('profile.client')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaUser className='text-[#7a0000]' />Profile
                            </Link>
                            <Link href={route('profile.edit')} className="mb-5 flex items-center gap-2 hover:text-[#7a0000] font-semibold">
                                <FaCog className='text-[#7a0000]' /> Account Setting
                            </Link>


                        </>
                    )}
                </div>

                <div className="mt-auto">
                    <p className="mb-2 text-sm text-gray-500">
                        {auth.user.name}
                    </p>

                    <button
                        onClick={() => setLogoutModal(true)}
                        className="flex text-lg items-center gap-2 hover:text-[#3a0000] text-[#7a0000]"
                    >
                        <FaSignOutAlt />
                        Logout
                    </button>


                </div>
            </aside>

            <main className="ml-64 w-[calc(100%-16rem)] min-h-screen p-6">
                {children}
            </main>

            <DeleteModal
                isOpen={logoutModal}
                onCancel={() => setLogoutModal(false)}
                onConfirm={handleLogout}
                title="Logout?"
                message="Are you sure you want to logout?"
                confirmText="Yes, Logout"
                confirmColor="bg-[#7a0000]"
            />



        </div>
    );
}
