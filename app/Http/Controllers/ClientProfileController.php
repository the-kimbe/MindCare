<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use App\Models\Appointment;
use Inertia\Inertia;

class ClientProfileController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        $appointments = Appointment::where('client_id', $user->id)
            ->with('doctor.user') 
            ->latest()
            ->get()
            ->map(function ($apt) {
                return [
                    'id' => $apt->id,
                    'doctor' => 'Dr. ' . ($apt->doctor->user->name ?? 'Unknown'),
                    'service' => $apt->doctor->specialization ?? 'Consultation',
                    'date' => $apt->date,
                    'time' => $apt->time,
                    'status' => ucfirst($apt->status),
                ];
            });

        return Inertia::render('Profile/ClientProfile', [
            'appointments' => $appointments,
            'auth' => [
                'user' => $user
            ]
        ]);
    }
}
