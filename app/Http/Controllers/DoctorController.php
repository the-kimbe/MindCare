<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use Inertia\Inertia;

class DoctorController extends Controller
{
    public function index()
    {
        $doctors = Doctor::with('user')->get();

        return Inertia::render('Doctors/Consultations', [
            'doctors' => $doctors
        ]);
 

    }
}
