<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;

class Blog extends Model
{
    protected $fillable = [
        'title',
        'description',
        'image',
        'publish_date',
    ];

    protected $casts = [
        'publish_date' => 'date',
    ];
}
