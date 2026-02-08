import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import Banner from '../components/dashboard/Banner';
import OverView from '../components/dashboard/OverView';
import ListDoctors from '../components/dashboard/ListDoctors';

import Categories from '../components/dashboard/Categories';

export default function ClientDashboard() {
    const { auth } = usePage().props;

    return (
        <AuthenticatedLayout>
            <Head title="Client Dashboard" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 max-w-[1600px] mx-auto  mb-96">

                <div className="lg:col-span-2 w-full bg-red-500 ">
                    <Banner user={auth.user} />

                    <Categories/>
                </div>

                <div className="lg:col-span-1 w-full mr-8 ">
                    <OverView />
                </div>

                <div className="lg:col-span-3 w-full mr-8 ">
                    <ListDoctors />
                </div>
                 
                 

            </div>
        </AuthenticatedLayout>
    );
}