<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DoctorsReviewController extends Controller
{
    public function index(Doctor $doctor)
    {
        $doctor->load('user'); // optional but recommended

        return Inertia::render('components/doctors/DoctorsReview', [
            'doctor' => $doctor
        ]);
    }
}
