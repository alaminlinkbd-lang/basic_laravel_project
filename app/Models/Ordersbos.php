<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ordersbos extends Model
{
    use HasFactory;

    protected $table = 'ordersbos';

    protected $fillable = [
        'customer_id',
        'address',
        'payment_method',
        'bkash_number',
        'bkash_trx',
        'nagad_number',
        'nagad_trx',
        'status',
        'order_date',
    ];

    protected $casts = [
        'order_date' => 'datetime',
    ];

    // Relationship with Invoicesbos (one-to-one)
    public function invoice()
    {
        return $this->hasOne(Invoicesbos::class, 'order_id');
    }

    // Relationship with Customer (many-to-one)
    public function customer()
    {
        return $this->belongsTo(Customer::class, 'customer_id');
    }
}
