<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class UserLoginModel extends Model
{
    use HasApiTokens, Notifiable;
    protected $table = 'user_login';

    protected $fillable = [
        'email',
        'password',
    ];

    protected $guarded = ['id'];

    protected $hidden = [
        'password',
        'remember_token'
    ];

    public $timestamps = false;
}
