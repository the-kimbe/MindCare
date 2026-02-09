<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Appointment;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class StatusController extends Controller
{
    public function index()
    {
        $appointments = Appointment::with('doctor.user')
            ->where('client_id', Auth::id())
            ->orderBy('date', 'desc')
            ->get();

        return Inertia::render('Dashboard/Status', [
            'appointments' => $appointments,
        ]);
    }
}
