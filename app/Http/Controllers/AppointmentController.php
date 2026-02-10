<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Appointment;
use Illuminate\Support\Facades\Auth;
use App\Models\Doctor;

class AppointmentController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'doctor_id' => 'required|exists:doctors,id',
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'date' => 'required|date|after_or_equal:today',
            'time' => 'required',
        ]);

        Appointment::create([
            'doctor_id' => $request->doctor_id,
            'client_id' => Auth::id(),
            'name' => $request->name,
            'email' => $request->email,
            'date' => $request->date,
            'time' => $request->time,
            'status' => 'pending',
        ]);

        return back()->with('success', 'Appointment booked successfully!');
    }
    public function accept(Appointment $appointment)
    {
        // Security check → make sure doctor owns this appointment
        if ($appointment->doctor_id !== Auth::user()->doctor->id) {
            abort(403);
        }

        $appointment->update([
            'status' => Appointment::CONFIRMED
        ]);

        return back()->with('success', 'Appointment confirmed.');
    }
    public function decline(Appointment $appointment)
    {
        if ($appointment->doctor_id !== Auth::user()->doctor->id) {
            abort(403);
        }

        $appointment->update([
            'status' => Appointment::CANCELLED
        ]);

        return back()->with('success', 'Appointment cancelled.');
    }

    public function destroy(Appointment $appointment)
    {
        $user = Auth::user();

        if (!$user) {
            abort(403, 'You must be logged in.');
        }

        // Make sure the appointment's doctor and user relationship is loaded
        $appointment->load('doctor.user');

        // Check if the logged-in user is the client of this appointment
        $isClient = $appointment->client_id === $user->id;

        // Check if the logged-in user is the doctor of this appointment
        $isDoctor = $appointment->doctor && $appointment->doctor->user && $appointment->doctor->user->id === $user->id;

        // If neither client nor doctor, forbid deletion
        if (!$isClient && !$isDoctor) {
            abort(403, 'Unauthorized action.');
        }

        // Delete the appointment
        $appointment->delete();

        // Redirect back with a success message
        return redirect()->back()->with('success', 'Appointment deleted successfully!');
    }
}
