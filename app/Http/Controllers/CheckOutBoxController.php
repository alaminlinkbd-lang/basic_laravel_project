<?php

namespace App\Http\Controllers;

use App\Models\Ordersbos;
use App\Models\Invoicesbos;
use App\Models\Invoice_item_bos;
use App\Models\Cart;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use App\Models\Category;

use Illuminate\Support\Facades\Session;

class CheckOutBoxController extends Controller
{
    /**
     * Process checkout and store order, invoice, and invoice items.
     */
      public function processCheckout(Request $request)
{
$request->validate([
    'address'          => 'required|string|max:255',
    'payment_method'   => 'required|string',
    'bkash_number'     => 'required_if:payment_method,bkash|string|nullable',
    'bkash_trx'        => 'required_if:payment_method,bkash|string|nullable',
    'nagad_number'     => 'required_if:payment_method,nagad|string|nullable',
    'nagad_trx'        => 'required_if:payment_method,nagad|string|nullable',
]);

$customerId = Auth::guard('customer')->id();

if (!$customerId) {
    return back()->withErrors(['error' => 'You must be logged in to checkout.']);
}

$cartItems = Cart::with('product')
    ->where('customer_id', $customerId)
    ->get();

if ($cartItems->isEmpty()) {
    return back()->withErrors(['error' => 'Your cart is empty.']);
}

DB::beginTransaction();

try {
    // Create Order using new + save()
    $order = new Ordersbos();
    $order->customer_id    = $customerId;
    $order->address        = $request->address;
    $order->payment_method = $request->payment_method;
    $order->bkash_number   = $request->bkash_number;
    $order->bkash_trx      = $request->bkash_trx;
    $order->nagad_number   = $request->nagad_number;
    $order->nagad_trx      = $request->nagad_trx;
    $order->status         = 'pending';
    $order->order_date     = Carbon::now();
    $order->save();

    // Create Invoice using new + save()
    $invoice = new Invoicesbos();
    $invoice->order_id     = $order->id;
    $invoice->invoice_date = Carbon::now();
    $invoice->total        = $cartItems->sum(fn($item) => $item->product->price * $item->quantity);
    $invoice->status       = 'Order Placed';
    $invoice->save();

    // Create Invoice Items using new + save()
    foreach ($cartItems as $item) {
        $invoiceItem = new Invoice_item_bos();
        $invoiceItem->invoice_id = $invoice->id;
        $invoiceItem->product_id = $item->product_id;
        $invoiceItem->quantity   = $item->quantity;
        $invoiceItem->price      = $item->product->price;
        $invoiceItem->subtotal   = $item->product->price * $item->quantity;
        $invoiceItem->customer_id   = $customerId;
        $invoiceItem->save();
    }

    // Clear customer cart (delete doesn't use create, so unchanged)
    Cart::where('customer_id', $customerId)->delete();

    DB::commit();

    return redirect()
        ->route('myorder.view', $invoice->id)
        ->with('success', 'Checkout completed successfully!');
} catch (\Throwable $e) {
    DB::rollBack();
    return back()->withErrors(['error' => 'Checkout failed: ' . $e->getMessage()]);
}

}
public function checkout(){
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

        $categories = Category::all();


    // Get authenticated customer via 'customer' guard
    $customers = Auth::guard('customer')->user();

    // Get all cart items for this customer, eager loading the related product
    $cartItems = Cart::with('product')
        ->where('customer_id', $customer->id)
        ->get();

    // Calculate total price from cart items
    $totalPrice = $cartItems->sum(function ($item) {
        return $item->product->price * $item->quantity;
    });

    // Return data to the Inertia view 'Orders/Checkout'
    return inertia('cheackOutBox', [
        'cartItems' => $cartItems,
        'totalPrice' => $totalPrice,
        'customers' => $customers,
        'category' => $categories,
        'carts' => $carts,
        'isLogin' => $islogin, // ✅ send correct value
        'customer'=>$name,
    ]);
    }
}
