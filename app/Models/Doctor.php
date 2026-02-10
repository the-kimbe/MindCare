<?php

// app/Models/Doctor.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Doctor extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'specialization',
        'bio',
        'experience_years',
        'profile_photo',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    protected $appends = ['profile_photo_url'];

    public function getProfilePhotoUrlAttribute()
    {
        return $this->profile_photo
            ? asset('storage/' . $this->profile_photo) // <-- this is key!
            : null;
    }

    public function appointments()
    {
        return $this->hasMany(Appointment::class);
    }
}
