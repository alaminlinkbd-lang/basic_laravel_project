<?php

namespace App\Http\Controllers;

use App\Models\Invoicesbos;
use Barryvdh\DomPDF\Facade\Pdf; // install barryvdh/laravel-dompdf
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Redirect;

use Illuminate\Http\Request;
use App\Models\Cart;

use App\Models\Category;

class InvoiceController extends Controller
{
     public function index()
    {

        $customer = Auth::guard('customer')->user();
$islogin = false;
        $name="Guest";
        if (Auth::guard('customer')->check()) {
            $islogin = true;
            $customer = Auth::guard('customer')->user();
            $name = Auth::guard('customer')->user()->name;

            $carts = Cart::with('product')
                ->where('customer_id', $customer->id)
                ->get()
                ->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'quantity' => $item->quantity,
                        'product' => $item->product,
                        
                    ];
                });
        } else {
            $sessionCart = Session::get('cart', []);
            $carts = collect($sessionCart)->map(function ($item) {
                $item['product'] = Product::find($item['product_id']);
                return $item;
            });
        }
$invoices = DB::select("
    SELECT 
        i.id as invoice_id,
        i.order_id,
        i.invoice_date,
        i.total,
        i.status,
        o.address,
        o.payment_method,
        c.name as customer_name,
        c.email as customer_email,
        GROUP_CONCAT(p.title SEPARATOR ', ') as product_names
    FROM invoicesbos i
    JOIN ordersbos o ON i.order_id = o.id
    JOIN customers c ON o.customer_id = c.id
    JOIN invoice_itemsbos ii ON i.id = ii.invoice_id
    JOIN products p ON ii.product_id = p.id
    WHERE c.id = ?
    GROUP BY 
        i.id, i.order_id, i.invoice_date, i.total, i.status,
        o.address, o.payment_method,
        c.name, c.email
    ORDER BY i.id DESC
    LIMIT 10
", [$customer->id]);



        $category=Category::all();
  
        return Inertia::render('Invoices/InvoiceList', [
            'invoices' => $invoices,
        'carts' => $carts,
        'isLogin' => $islogin, // ✅ send correct value
        'customer'=>$name,
        'category'=>$category,
        ]);
    }

 public function show($id)
{
    if (!Auth::guard('customer')->check()) {
        return Redirect::route('customer.login.page')->with('success', 'Login Now');
    }

    $isLogin = true;
    $customer = Auth::guard('customer')->user();
    $name = $customer->name;

    $carts = Cart::with('product')
        ->where('customer_id', $customer->id)
        ->get()
        ->map(function ($item) {
            return [
                'id' => $item->id,
                'quantity' => $item->quantity,
                'product' => $item->product,
            ];
        });

    $invoice = Invoicesbos::with([
        'order.customer',
        'items.product'
    ])->findOrFail($id);

    if ($invoice->order->customer_id== $customer->id || Auth::guard('web')->check()) {
        
    }else{
        abort(403, 'Unauthorized access');
    }

    $category = Category::all();


    return Inertia::render('Invoices/Show', [
        'invoice'   => $invoice,
        'carts'     => $carts,
        'isLogin'   => $isLogin,
        'customer'  => $name,
        'category'  => $category,
    ]);
}

    public function downloadPDF($id)
    { 
        $invoice = Invoicesbos::with([
            'order.customer',
            'items.product'
        ])->findOrFail($id);

        if ($invoice->order->customer_id !== Auth::guard('customer')->id()) {
            abort(403, 'Unauthorized access');
        }

        $pdf = Pdf::loadView('invoices.pdf', compact('invoice'));
        return $pdf->download('invoice_' . $invoice->id . '.pdf');
    }
    
    public function updateStatus(Request $request)
{
    
    $request->validate([
        'invoicebox_id' => 'required|integer',
        'status'   => 'required|string|',
    ]);

    // Find the invoice
    $invoice = Invoicesbos::where('id', $request->invoicebox_id)->first();

    if ($invoice) {
        $invoice->status = $request->status;
        $invoice->save();

        
    }

    // Optional: return error if invoice not found
    
}
}
