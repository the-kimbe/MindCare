<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use App\Models\Appointment;

class DoctorAppointmentController extends Controller
{
    public function index()
    {
        $doctor = Auth::user()->doctor;

        abort_if(!$doctor, 403, 'Doctor not found');

        // ALL appointments of this doctor
        $appointments = Appointment::where('doctor_id', $doctor->id)
            ->with('client')
            ->orderBy('date')
            ->orderBy('time')
            ->get();

        // Today's appointments
        $todayAppointments = Appointment::where('doctor_id', $doctor->id)
            ->whereDate('date', today())
            ->with('client')
            ->orderBy('time')
            ->get();

        // Counts
        $confirmed = Appointment::where('doctor_id', $doctor->id)
            ->where('status', 'confirmed')
            ->count();

        $pending = Appointment::where('doctor_id', $doctor->id)
            ->where('status', 'pending')
            ->count();

        return inertia('Doctors/DoctorAppointment', [
            'appointments' => $appointments,
            'todayAppointments' => $todayAppointments,
            'confirmed' => $confirmed,
            'pending' => $pending,
        ]);
    }
}
