<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Invoice_item_bos extends Model
{
    use HasFactory;

    protected $table = 'invoice_itemsbos'; // ✅ table নাম ঠিক আছে

    protected $fillable = [
        'invoice_id',
        'product_id',
        'quantity',
        'price',
        'subtotal',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'subtotal' => 'decimal:2',
    ];

    // ✅ Relationship with Invoice (many-to-one)
    public function invoice()
    {
        return $this->belongsTo(Invoicesbos::class, 'invoice_id');
    }

    // ✅ Relationship with Product (many-to-one)
    public function product()
    {
        return $this->belongsTo(Product::class, 'product_id');
    }
}
