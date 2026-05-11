<?php

namespace App\Http\Controllers;
use App\Models\Product;
use App\Models\Category;
use App\Models\Cart;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;

use Inertia\Response;

class MainControllers extends Controller
{
    public function index()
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
        $products = Product::with('user')->latest()->paginate(8);
        
        return Inertia::render('index', [
            'products' => $products,
            'category' => $categories,
            'carts' => $carts,
            'isLogin' => $islogin, // ✅ send correct value
            'customer'=>$name,
        ]);
    }

    // Endpoint to remove cart item for guest session carts
    public function session(Request $request, $productId)

    { 
        $cart = Session::get('cart', []);
        $cart = array_filter($cart, fn($item) => $item['product_id'] != $productId);
        Session::put('cart', $cart);

      

    }
     public function admin(){
        return redirect()->route('login');
     }

}
