<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Appointment extends Model
{
    use HasFactory;

    protected $fillable = [
        'doctor_id',
        'client_id',
        'name',
        'email',
        'date',
        'time',
        'status',
    ];

    const PENDING = 'pending';
    const CONFIRMED = 'confirmed';
    const CANCELLED = 'cancelled';

    public function doctor()
    {
        return $this->belongsTo(Doctor::class);
    }

    public function client()
    {
        return $this->belongsTo(User::class, 'client_id');
    }

    // User.php
    public function appointments()
    {
        // Get appointments where this user is the doctor
        return $this->hasMany(Appointment::class, 'doctor_id');
    }
}
