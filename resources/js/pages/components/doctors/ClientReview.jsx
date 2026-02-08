import React from 'react';
import { Star } from 'lucide-react';

export default function ClientReview({ review }) {
    
    return (
        <div className="bg-white p-5 rounded-2xl shadow border border-gray-200 hover:shadow-lg transition flex flex-col">
            {/* Reviewer Info */}
            <div className="flex items-center gap-4 mb-4">
                <img
                    src={review.client_avatar || `https://ui-avatars.com/api/?name=${review.client_name}&background=f3f0ff&color=7a0000`}
                    alt={review.client_name}
                    className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                    <h4 className="font-semibold text-gray-800">{review.client_name}</h4>
                    <div className="flex items-center gap-1 text-yellow-500">
                        {Array.from({ length: review.rating }).map((_, i) => (
                            <Star key={i} size={16} fill="currentColor" />
                        ))}
                        {Array.from({ length: 5 - review.rating }).map((_, i) => (
                            <Star key={i} size={16} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Review Text */}
            <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
        </div>
    );
}
