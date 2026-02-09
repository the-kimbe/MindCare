<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Doctor;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Support\Facades\Storage;

class DoctorProfileController extends Controller
{
    public function index()
    {
        $user = User::with('doctor')->findOrFail(Auth::id());
        // If doctor record doesn't exist, create it
        if (!$user->doctor) {
            $user->doctor()->create([
                'specialization' => '',
                'bio' => '',
                'experience_years' => 0,
                'profile_photo' => null,
            ]);
            $user->load('doctor'); // reload relation
        }

        return Inertia::render('Doctors/DoctorProfile', [
            'doctor' => $user->doctor,
        ]);
    }



    public function update(Request $request)
    {
        $user = Auth::user();
        $doctor = $user->doctor;

        $request->validate([
            'specialization' => 'required|string|max:255',
            'bio' => 'nullable|string|max:1000',
            'experience_years' => 'nullable|integer|min:0|max:100',
            'profile_photo' => 'nullable|image|max:2048',
        ]);

        if ($request->hasFile('profile_photo')) {

            if ($doctor->profile_photo) {
                Storage::disk('public')->delete($doctor->profile_photo);
            }

            $doctor->profile_photo = $request
                ->file('profile_photo')
                ->store('doctor_photos', 'public');
        }

        $doctor->specialization = $request->specialization;
        $doctor->bio = $request->bio;
        $doctor->experience_years = $request->experience_years;
        $doctor->save();

        return redirect()->route('doctor.profile')
            ->with('success', 'Profile updated successfully!');
    }
}
