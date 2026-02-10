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

        // Total Clients (unique clients)
        $totalClients = Appointment::where('doctor_id', $doctor->id)
            ->distinct('client_id')
            ->count('client_id');

        // Total Appointments
        $totalAppointments = Appointment::where('doctor_id', $doctor->id)->count();

        // Today's Appointments
        $todayAppointments = Appointment::where('doctor_id', $doctor->id)
            ->whereDate('date', now()) // only today
            ->get();

        // Pending Appointments
        $pendingAppointments = Appointment::where('doctor_id', $doctor->id)
            ->where('status', Appointment::PENDING)
            ->count();

        return Inertia::render('Dashboard/DoctorDashboard', [
            'totalClients' => $totalClients,
            'totalAppointments' => $totalAppointments,
            'todayAppointments' => $todayAppointments,
            'pendingAppointments' => $pendingAppointments,
        ]);
    }

    public function completeAppointment(Request $request, Appointment $appointment)
    {
        $doctor = Auth::user()->doctor;

        if ($appointment->doctor_id !== $doctor->id) {
            abort(403, 'Unauthorized action.');
        }

        $appointment->status = 'completed';
        $appointment->save();

        return redirect()->back()->with('success', 'Appointment marked as completed!');
    }
}
