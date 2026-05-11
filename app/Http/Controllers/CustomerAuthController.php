<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Session;
use App\Models\Product;

use App\Models\Cart;

use App\Models\Category;

use Inertia\Inertia;

class CustomerAuthController extends Controller
{
    public function showRegister()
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

        if (Auth::guard('customer')->check()) {
           return redirect()->route('index')->with('success', 'Customer updated successfully.');
        }

        $category=Category::all();
        return Inertia::render('Customers/Register',[
        'carts' => $carts,
        'isLogin' => $islogin, // ✅ send correct value
        'customer'=>$name,
        'category'=>$category,
        ]);
    }

    public function register(Request $request)
    {      
         if (Auth::guard('customer')->check()) {
            return redirect()->route('index')->with('success', 'Customer updated successfully.');
        }
        $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:customers,email',
            'password' => 'required|string|min:6',
        ]);

        Customer::create([
            'name'     => $request->name,
            'email'    => $request->email,
            'password' => Hash::make($request->password),
        ]);

        return redirect()->route('customer.login.page')->with('success', 'Account created successfully. Please login.');
    }

    public function showLogin()
    {   $customer = Auth::guard('customer')->user();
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

        $category=Category::all();
        if (Auth::guard('customer')->check()) {
           return redirect()->route('index')->with('success', 'Customer updated successfully.');
        }

        $category=Category::all();
        if (Auth::guard('customer')->check()) {
            return redirect()->route('index')->with('success', 'Customer updated successfully.');
        }

        return Inertia::render('Customers/Login',[
        'carts' => $carts,
        'isLogin' => $islogin, // ✅ send correct value
        'customer'=>$name,
        'category'=>$category,
        ]);
    }

    public function login(Request $request)
    {   
        if (Auth::guard('customer')->check()) {
       
             return redirect()->back()->with('success', 'Done!');
          
        }
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        if (Auth::guard('customer')->attempt($request->only('email', 'password'))) {
             $customerId = Auth::guard('customer')->id();

            // Merge guest cart from session into DB
                            $sessionCart = Session::get('cart', []);

                        foreach ($sessionCart as $productId => $item) {
                                $cartItem = Cart::where('customer_id', $customerId)
                                                ->where('product_id', $productId)
                                                ->first();

                        if ($cartItem) {
                            // Increment quantity if product already in cart
                            $cartItem->increment('quantity', $item['quantity']);
                        } else {
                            // Create new cart row
                            Cart::create([
                                'customer_id' => $customerId,
                                'product_id'  => $productId,
                                'quantity'    => $item['quantity'],
                            ]);
                           }
                 }

      // Clear session cart after merging
             Session::forget('cart');
    }else{
            return back()->withErrors([
    'error' => 'Email Or Password Can Not match',
]);
    }
}
    public function showLogin2()
    {   $customer = Auth::guard('customer')->user();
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

        $category=Category::all();
        if (Auth::guard('customer')->check()) {
           return redirect()->route('cart.index')->with('success', 'Customer updated successfully.');
        }

        $category=Category::all();
        if (Auth::guard('customer')->check()) {
            return redirect()->route('cart.index')->with('success', 'Customer updated successfully.');
        }

        return Inertia::render('Customers/Login2',[
        'carts' => $carts,
        'isLogin' => $islogin, // ✅ send correct value
        'customer'=>$name,
        'category'=>$category,
        ]);
    }

    public function login2(Request $request)
    {   
        if (Auth::guard('customer')->check()) {
         
             return redirect()->route('cart.index')->with('success', 'Customer updated successfully.');
         
        }
        $request->validate([
            'email'    => 'required|email',
            'password' => 'required|string',
        ]);

        if (Auth::guard('customer')->attempt($request->only('email', 'password'))) {
             $customerId = Auth::guard('customer')->id();

            // Merge guest cart from session into DB
            $sessionCart = Session::get('cart', []);

            foreach ($sessionCart as $productId => $item) {
                $cartItem = Cart::where('customer_id', $customerId)
                                ->where('product_id', $productId)
                                ->first();

                    if ($cartItem) {
                        // Increment quantity if product already in cart
                        $cartItem->increment('quantity', $item['quantity']);
                    } else {
                        // Create new cart row
                        Cart::create([
                            'customer_id' => $customerId,
                            'product_id'  => $productId,
                            'quantity'    => $item['quantity'],
                        ]);
                    }
                }

                // Clear session cart after merging
                        Session::forget('cart');
     }else{
            return back()->withErrors([
    'error' => 'Email Or Password Can Not match',
]);

     }
  }

    public function logout()
    {
        Auth::guard('customer')->logout();
       
    }

    public function index()
    {
        return Inertia::render('Customers/Index', [
            'customers' => Customer::latest()->get(),
        ]);
    }

    public function edit(Customer $customer)
    {
        return Inertia::render('Customers/Edit', [
            'customer' => $customer
        ]);
    }

    public function update(Request $request, Customer $customer)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:customers,email,' . $customer->id,
        ]);

        $customer->update($request->only('name', 'email'));

        return redirect()->route('customers.index')->with('success', 'Customer updated successfully.');
    }

    public function destroy(Customer $customer)
    {
        $customer->delete();
        return redirect()->route('customers.index')->with('success', 'Customer deleted successfully.');
    }
}
