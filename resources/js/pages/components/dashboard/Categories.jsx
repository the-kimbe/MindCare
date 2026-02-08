import React from 'react';
import { FaBrain } from 'react-icons/fa';

export default function Categories() {
    const categories = [
        'Trauma',
        'Child Psychology',
        'Adolescent',
        'CBT',
        'Family Therapy',
        'Addiction',
        'Stress Management',
        'Relationship Counseling',
        'Anger Management',
        'Depression Support',
        'Anxiety Therapy',
        'Career Guidance',
        'Mindfulness',
        'Behavioral Therapy',
    ];

    return (
        <div className="mt-5">
            <div className="flex items-center justify-center mb-2">
                <FaBrain className="text-4xl text-[#7a0000]" />
            </div>

            <h1 className="text-4xl font-semibold text-center mb-3">Categories</h1>

            <div className="flex flex-wrap gap-4 justify-center">
                {categories.map((category) => (
                    <span
                        key={category}
                        className="px-4 py-2 text-[#7a0000] border border-[#7a0000] rounded-full cursor-pointer hover:bg-[#7a0000] hover:text-white transition"
                    >
                        {category}
                    </span>
                ))}
            </div>
        </div>
    );
}
