import React from 'react';
import { FaSmile, FaCalendarCheck, FaUserMd, FaEnvelope, FaStar } from 'react-icons/fa';

export default function OverView() {
    const stats = [
        { id: 1, title: 'Happy Clients', value: '1,234', icon: <FaSmile className="text-white text-2xl" />, },
        { id: 2, title: 'Consultations Done', value: '3,456', icon: <FaCalendarCheck className="text-white text-2xl" />, },
        { id: 3, title: 'Active Doctors', value: '78', icon: <FaUserMd className="text-white text-2xl" />,  },
        { id: 4, title: 'Messages', value: '12', icon: <FaEnvelope className="text-white text-2xl" />,  },
        { id: 5, title: 'Ratings Given', value: '4.9/5', icon: <FaStar className="text-white text-2xl" />, },
    ];

    return (
        <div className="flex flex-col gap-4">
            <h1 className='text-2xl font-bold text-black items-center'>Overview</h1>
            {stats.map((stat) => (
                <div key={stat.id} className={`flex items-center p-4 rounded-xl shadow-lg ${stat.bgColor} text-white
            bg-black rounded-[2rem] overflow-hidden
        
        `}>
            
                    <div className="p-3 rounded-full bg-white/20 mr-4 flex items-center justify-center">
                        {stat.icon}
                    </div>
                    <div>
                        <h3 className="text-md  font-semibold">{stat.title}</h3>
                        <p className="text-xl  font-bold">{stat.value}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}
