<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    protected $fillable = [
        'customer_id',
        'invoice_number',
        'total_amount',
        'status',
        'invoice_date',
    ];

    protected $casts = [
        'invoice_date'  => 'date',
        'total_amount'  => 'decimal:2',
    ];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function items()
    {
        return $this->hasMany(InvoiceItem::class);
    }

    // optional: orders linked to invoice
    public function orders()
    {
        return $this->hasMany(Order::class);
    }
}
