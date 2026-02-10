import { Link, usePage, } from '@inertiajs/react';
import { Inertia } from '@inertiajs/inertia';
import { FaSignOutAlt, FaHome, FaUserMd, FaCog, FaUser, FaInfoCircle, FaChartLine, FaCalendarAlt } from 'react-icons/fa';
import { Toaster, toast } from 'react-hot-toast';
import { useEffect } from 'react';

export default function AuthenticatedLayout({ children }) {
     const { props } = usePage();
    const { auth, flash } = usePage().props;
    const logoutQuery = new URLSearchParams(window.location.search).get('logout');

    useEffect(() => {
        if (logoutQuery === 'success') {
            toast.success('Logged out successfully!');
        }
    }, [logoutQuery]);


    const handleLogout = (e) => {
        e.preventDefault();

        Inertia.post(route('logout'), {}, {
            onSuccess: () => {
                toast.success('Logged out successfully!');
            },
        });
    };


    return (
        <div className="flex min-h-screen bg-gray-100">
            <Toaster position="top-right" />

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
                        onClick={(e) => {
                            e.preventDefault();
                            Inertia.post(route('logout'), {}, {
                                onSuccess: () => {
                                    toast.success('Logged out successfully!');
                                },
                                onError: () => {
                                    toast.error('Logout failed!');
                                },
                            });
                        }}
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


        </div>
    );
}
