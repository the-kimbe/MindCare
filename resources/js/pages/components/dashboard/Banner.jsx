import React from 'react';

export default function Banner({ user }) {
    return (
        <div className="relative max-w-10xl mx-auto bg-black rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row items-center overflow-hidden shadow-sm">

            {/* Decorative Soft Glow / Circle */}
            <div className="absolute top-[-20%] left-[-5%] w-64 h-64 bg-[#e9e4ff] rounded-full blur-3xl opacity-60"></div>

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between w-full">

                {/* Left Side: Welcome Text */}
                <div className="text-left space-y-2 md:max-w-md">
                    <h1 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
                        Hi, {user?.name || 'User'}
                    </h1>
                    <p className="text-white text-lg md:text-xl font-medium">
                        Ready to start your day with some appointments?
                    </p>
                </div>

                {/* Right Side: Illustration */}
                <div className="relative mt-4 md:mt-0 md:ml-8">
                    <div className="relative w-64 md:w-80 h-48 flex items-center justify-center">
                        <img 
                            src="/assets/12.png"
                            alt="Welcome Illustration" 
                            className="w-full h-auto object-contain z-10 drop-shadow-xl"
                        />
                        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-purple-200/30 rounded-full blur-2xl"></div>
                    </div>
                </div>
            </div>

            {/* Floating Dots */}
            <div className="absolute top-10 left-1/4 w-2 h-2 bg-[#7a0000] rounded-full opacity-40"></div>
            <div className="absolute top-5 left-2/3 w-10 h-10 bg-[#7a0000] rounded-full opacity-40"></div>
            <div className="absolute bottom-10 right-1/3 w-3 h-3 bg-[#7a0000] rounded-full opacity-40"></div>
            <div className="absolute bottom-10 right-1/4 w-5 h-5 bg-[#7a0000] rounded-full opacity-40"></div>
        </div>
    );
}
