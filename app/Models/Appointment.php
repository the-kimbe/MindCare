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

    public function doctor() {
        return $this->belongsTo(Doctor::class);
    }

    public function client() {
        return $this->belongsTo(User::class, 'client_id');
    }
}
