<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Models\Doctor;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DoctorController;
use App\Http\Controllers\DoctorsReviewController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\AboutController;
use App\Http\Controllers\StatusController;
use App\Http\Controllers\DoctorProfileController;
use App\Http\Controllers\ClientProfileController;
use App\Http\Controllers\DoctorAppointmentController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
})->name('home');


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});


Route::middleware('guest')->group(function () {
    Route::get('/register', [RegisteredUserController::class, 'create'])->name('register');
    Route::post('/register', [RegisteredUserController::class, 'store']);
});



Route::middleware('auth')->group(function () {

    Route::get('/dashboard', function () {
        return Inertia::render('Dashboard/ClientDashboard');
    })->name('dashboard');

    Route::get('/doctor/dashboard', function () {
        return Inertia::render('Dashboard/DoctorDashboard');
    })->name('doctor.dashboard');


    Route::get('/consultations', [DoctorController::class, 'index'])->name('consultations');

    Route::get('/doctorsReview/{doctor}', [DoctorsReviewController::class, 'index'])
        ->name('doctorsReview');

    Route::post('/appointments', [AppointmentController::class, 'store'])->name('appointments.store');

    Route::get('/about', [AboutController::class, 'index'])->name('about');

    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');

    Route::get('/status', [StatusController::class, 'index'])->name('status');

    Route::get('/Profile/ClientProfile', [ClientProfileController::class, 'index'])->name('profile.client');

    Route::get('/doctor/profile', [DoctorProfileController::class, 'index'])->name('doctor.profile');
    Route::post('/doctor/profile', [DoctorProfileController::class, 'update'])->name('doctor.profile.update');


    Route::get('/doctor/appointments', [DoctorAppointmentController::class, 'index'])->name('doctor.appointments');

    Route::patch('/appointments/{appointment}/accept', [AppointmentController::class, 'accept'])
        ->name('appointments.accept');

    Route::patch('/appointments/{appointment}/decline', [AppointmentController::class, 'decline'])
        ->name('appointments.decline');

    Route::post('/doctor/appointment/{appointment}/complete', [DoctorDashboardController::class, 'completeAppointment'])->name('doctor.appointment.complete');


    Route::delete('/appointments/{appointment}', [AppointmentController::class, 'destroy'])
        ->name('appointments.destroy')
        ->missing(function () {
            abort(404);
        });
});


Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth'])
    ->name('dashboard');



Route::post('/logout', function () {
    Auth::logout();
    request()->session()->invalidate();
    request()->session()->regenerateToken();

    return Inertia::redirect(route('home'))->with('success', 'Logged out successfully!');
})->name('logout');


require __DIR__ . '/auth.php';
