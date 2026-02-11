
import React from 'react';

export default function ConfirmModal({
    isOpen,
    onCancel,
    onConfirm,
    title = "Confirm Action",
    message = "Are you sure?",
    confirmText = "Confirm",
    confirmColor = "bg-red-600"
}) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-6 w-80 text-center shadow-lg">
                <h3 className="text-lg font-bold mb-4">{title}</h3>

                <p className="text-sm text-gray-600 mb-6">
                    {message}
                </p>

                <div className="flex justify-between gap-4">
                    <button
                        className="px-4 py-2 bg-gray-200 rounded-xl"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                    <button
                        className={`px-4 py-2 text-white rounded-xl ${confirmColor}`}
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
