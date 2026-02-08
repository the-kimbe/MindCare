<?php

namespace App\Http\Controllers;

use App\Models\Doctor;
use Inertia\Inertia;

use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $doctors = Doctor::with('user')
            ->latest()
            ->take(6) // 🔥 only show 3
            ->get();

        return Inertia::render('Dashboard/ClientDashboard', [
            'doctors' => $doctors
        ]);
    }
}
