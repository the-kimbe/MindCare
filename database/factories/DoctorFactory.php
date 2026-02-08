<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;
use App\Models\Doctor;

class DoctorFactory extends Factory
{
    protected $model = Doctor::class;

    public function definition(): array
    {
        return [
            'user_id' => User::factory(), // create a user automatically
            'specialization' => $this->faker->randomElement([
                'Trauma',
                'Child Psychology',
                'Adolescent Psychology',
                'CBT',
                'Family Therapy',
                'Addiction'
            ]),
            'bio' => $this->faker->paragraph(3),
            'experience_years' => $this->faker->numberBetween(1, 20),
            'profile_photo' => 'https://i.pravatar.cc/150?img=' . $this->faker->numberBetween(1, 70),
        ];
    }
}
