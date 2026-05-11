<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{ 
    use HasFactory;
  protected $table = 'products';
    protected $fillable = [
        'title',
        'description',
        'category_id',
        'price',
        'rating',
        'user_id',
        'img1',
        'img2',
        'img3',
        'img4',
        'created_at',
        'updated_at',
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
