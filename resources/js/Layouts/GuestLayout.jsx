import React from 'react';
import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div 
            className="min-h-screen flex flex-col sm:justify-center items-center pt-6 sm:pt-0 bg-cover bg-center relative"
            style={{ backgroundImage: "url('/assets/11.jpg')" }} 
        >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

            <div className="relative z-10 w-full sm:max-w-md mt-6 px-6 py-4 overflow-hidden">
                {children}
            </div>
        </div>
    );
}