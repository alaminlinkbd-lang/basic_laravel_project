<?php
// app/Http/Controllers/CartController.php
namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Models\Category;

class CartController extends Controller
{

   
    
    public function index()
    {  
        if (!Auth::guard('customer')->check()) {
         
             return redirect()->route('customer.login.page2')->with('success', 'Login First');
         
        }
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


// navbar top
        if (Auth::guard('customer')->check()) {
            $customer = Auth::guard('customer')->user();
            $cart = Cart::with('product')->where('customer_id',  $customer->id)->get();
        } else {
            $sessionCart = Session::get('cart', []);
            $cart = collect($sessionCart)->map(function ($item) {
                $item['product'] = Product::find($item['product_id']);
                return (object) $item;
            });
        }
        
        $categories = Category::all();
        return Inertia::render('Cart/Index', [
            'cart' => $cart,
            'carts' => $carts,
            'isLogin' => $islogin, // ✅ send correct value
            'customer'=>$name,
            'category' => $categories,
        ]);
    }

    // Add item to cart
    public function store(Request $request)
      {
               
                $customer = Auth::guard('customer')->user();
                $request->validate([
                'product_id' => 'required|exists:products,id',
                'quantity'   => 'nullable|integer|min:1',
                ]);

                $quantity  = $request->quantity ?? 1;
                $productId = $request->product_id;

                if (Auth::guard('customer')->check()) {
                    $cartItem = Cart::where('customer_id', $customer->id)
                                    ->where('product_id', $productId)
                                    ->first();

                    if ($cartItem) {
                        $cartItem->increment('quantity', $quantity);
                    } else {
                        Cart::create([
                            'customer_id'    => $customer->id,
                            'product_id' => $productId,
                            'quantity'   => $quantity,
                        ]);
                    }
                } else {
                    $cart = Session::get('cart', []);
                    if (isset($cart[$productId])) {
                        $cart[$productId]['quantity'] += $quantity;
                    } else {
                        $cart[$productId] = [
                            'product_id' => $productId,
                            'quantity'   => $quantity,
                        ];
                    }
                    Session::put('cart', $cart);
                    }
        
         return back()->with('success', 'Added to cart!');
       
 
    }

    // Remove item from cart
    public function destroy($productId)
    {
        $customer = Auth::guard('customer')->user();
        if (Auth::guard('customer')->check()) {
            Cart::where('customer_id', $customer->id)->where('product_id', $productId)->delete();
        } else {
            $cart = Session::get('cart', []);
            if (isset($cart[$productId])) {
                unset($cart[$productId]);
                Session::put('cart', $cart);
            }
        }

        return back()->with('success', 'Removed from cart!');
    }
     public function clear()
    {
        if (Auth::guard('customer')->check()) {
            $customerId = Auth::guard('customer')->id();
            Cart::where('customer_id', $customerId)->delete();
        } else {
            // Optional: clear guest session cart
            Session::forget('cart');
        }

        return redirect()->back()->with('success', 'Cart cleared successfully.');
    }
}
