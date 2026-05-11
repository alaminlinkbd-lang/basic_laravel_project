<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Invoicesbos extends Model
{
    use HasFactory;

    protected $table = 'invoicesbos';

    protected $fillable = [
        'order_id',
        'invoice_date',
        'total',
        'status',
    ];

    protected $casts = [
        'invoice_date' => 'datetime',
        'total' => 'decimal:2',
    ];

    // Relationship with Order (many-to-one)
   // Relationship with Order (many-to-one)
// Relationship with Ordersbos (many-to-one)
public function order()
{
    return $this->belongsTo(Ordersbos::class, 'order_id');
}



    // Relationship with InvoiceItems (one-to-many)
    public function items()
    {
        return $this->hasMany(Invoice_item_bos::class, 'invoice_id');
    }
}