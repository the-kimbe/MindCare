<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use App\Models\Appointment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DoctorDashboardController extends Controller
{
    public function index()
    {
        $doctor = Auth::user()->doctor;

        // Abort if the logged-in user doesn't have a doctor profile
        abort_if(!$doctor, 403, 'Doctor profile not found.');

        $doctorId = $doctor->id;

        // Total unique clients
        $totalClients = Appointment::where('doctor_id', $doctorId)
            ->distinct('client_id')
            ->count('client_id');

        // Total appointments
        $totalAppointments = Appointment::where('doctor_id', $doctorId)->count();

        // Upcoming appointments (today and future)
        $upcomingAppointments = Appointment::where('doctor_id', $doctorId)
            ->whereDate('date', '>=', now())
            ->orderBy('date')
            ->orderBy('time')
            ->with('client') 
            ->get();

        // Pending appointments
        $pendingAppointments = Appointment::where('doctor_id', $doctorId)
            ->where('status', 'pending')
            ->count();

        return Inertia::render('Doctor/Dashboard', [
            'auth' => Auth::user(),
            'totalClients' => $totalClients,
            'totalAppointments' => $totalAppointments,
            'todayAppointments' => $upcomingAppointments ?? [],
            'pendingAppointments' => $pendingAppointments,
        ]);
    }
}
