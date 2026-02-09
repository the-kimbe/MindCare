<?php
// app/Http/Controllers/DoctorDashboardController.php
namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use App\Models\Appointment;
use Illuminate\Http\Request;

class DoctorDashboardController extends Controller
{
    public function index()
    {
        $doctor = Auth::user()->doctor;

        abort_if(!$doctor, 403, 'Doctor profile not found.');

        $doctorId = $doctor->id;



        if (!$doctor) {
            return redirect()->back()->with('error', 'Doctor profile not found.');
        }

        $doctorId = $doctor->id;


        // Count unique clients
        $totalClients = Appointment::where('doctor_id', $doctorId)
            ->groupBy('client_id')
            ->get()
            ->count();

        // Total appointments
        $totalAppointments = Appointment::where('doctor_id', $doctorId)->count();

        // Today's appointments
        $todayAppointments = Appointment::where('doctor_id', $doctorId)
            ->whereDate('date', today())
            ->with('client') // make sure to eager load client
            ->get();

        // Pending appointments
        $pendingAppointments = Appointment::where('doctor_id', $doctorId)
            ->where('status', 'pending')
            ->count();

        return inertia('Doctor/Dashboard', [
            'totalClients' => $totalClients,
            'totalAppointments' => $totalAppointments,
            'todayAppointments' => $todayAppointments,
            'pendingAppointments' => $pendingAppointments,
        ]);
    }
}
