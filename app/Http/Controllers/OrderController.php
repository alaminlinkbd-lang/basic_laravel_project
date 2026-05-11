<?php
// app/Http/Controllers/PaymentController.php
namespace App\Http\Controllers;
use App\Models\Invoice;
use Illuminate\Support\Str;
use App\Models\Category;
use App\Models\Order;
use App\Models\Cart;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

use App\Models\Invoicesbos;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Redirect;

use Illuminate\Support\Facades\Session;

use Inertia\Inertia;

class OrderController extends Controller
{   
    public function index()
    {
        // If you want only logged-in customer's orders
        if (Auth::guard('customer')->check()) {
            $customer = Auth::guard('customer')->user();
            $orders = Order::with('customer')
                ->where('customer_id', $customer->id)
                ->orderByDesc('date')
                ->get();
        } else {
            // If admin, show all orders
            $orders = Order::with('customer')
                ->orderByDesc('date')
                ->get();
        }

        return Inertia::render('Orders/Index', [
            'orders' => $orders
        ]);
    }

    public function checkoutForm()
{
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
    return inertia('Orders/Checkout', [
        'cartItems' => $cartItems,
        'totalPrice' => $totalPrice,
        'customers' => $customers,
        'category' => $categories,
        'carts' => $carts,
        'isLogin' => $islogin, // ✅ send correct value
        'customer'=>$name,
    ]);
}

public function processCheckout(Request $request)
{
    $request->validate([
        'address' => 'required|string|max:255',
        'payment_method' => 'required|string',
    ]);

    $customer = Auth::guard('customer')->user();
    $cartItems = Cart::with('product')->where('customer_id', $customer->id)->get();

    if ($cartItems->isEmpty()) {
        return back()->withErrors(['cart' => 'Your cart is empty.']);
    }

    $screenshotPath = null;
    if ($request->hasFile('screenshot')) {
        $screenshotPath = $request->file('screenshot')->store('payment_screenshots', 'public');
    }

    foreach ($cartItems as $item) {
        // Create Order
        $order = Order::create([
            'customer_id' => $customer->id,
            'address' => $request->address,
            'product_name' => $item->product->title,
            'quantity' => $item->quantity,
            'price' => $item->product->price,
            'status' => 'pending',
            'date' => Carbon::now()->toDateString(),
            'payment_method' => $request->payment_method,
            'payment_number' => $request->bkash_number ?? $request->nagad_number ?? null,
            'transaction_id' => $request->bkash_trx ?? $request->nagad_trx ?? null,
            'payment_screenshot' => $screenshotPath,
        ]);

        // Create Invoice for each product in the order
        Invoice::create([
            'customer_id'   => $customer->id,
            'product_id'    => $item->product->id,
            'invoice_number'=> 'INV-' . strtoupper(Str::random(8)),
            'total_amount'  => $item->product->price * $item->quantity,
            'status'        => 'Pending',
            'invoice_date'  => Carbon::now()->toDateString(),
        ]);
    }

    // Clear Cart
    Cart::where('customer_id', $customer->id)->delete();

    return redirect('/orders')->with('success', 'Order placed successfully!');
}

    public function destroy(Order $order)
{
    // Optional: Check if the authenticated customer owns this order
    if ($order->customer_id !== auth()->guard('customer')->id()) {
        abort(403, 'Unauthorized action.');
    }

    $order->delete();

    return redirect()->route('orders.index')->with('success', 'Order deleted successfully.');
}

 public function myorder($id)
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

    if ($invoice->order->customer_id !== $customer->id) {
        abort(403, 'Unauthorized access');
    }

    $category = Category::all();


    return Inertia::render('Orders/MyOrderTrack', [
        'invoice'   => $invoice,
        'carts'     => $carts,
        'isLogin'   => $isLogin,
        'customer'  => $name,
        'category'  => $category,
    ]);
}

}
