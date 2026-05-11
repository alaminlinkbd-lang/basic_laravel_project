<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Facades\DB;

use App\Models\Invoicesbos;
use App\Models\Cart;

class ProductController extends Controller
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

        $products = Product::with('category')->latest()->get();
        return Inertia::render('Products/Index', 
        [
            'products' => $products,
            'carts' => $carts,
            'isLogin' => $islogin, // ✅ send correct value
            'customer'=>$name,
        ]);
    }

    public function create()
{
    $categories = Category::all();
    return Inertia::render('Products/Create', ['categories' => $categories]);
}

public function store(Request $request)
{
    \Log::info('Store method called', $request->all());
    \Log::info('Files received:', array_keys($request->allFiles()));

    // Validate the input
    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'required|string',
        'category_id' => 'required|exists:categories,id',
        'price' => 'required|numeric|min:0',
        'rating' => 'required|numeric|min:0|max:5',

        // Images
        'img1' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        'img2' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        'img3' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
        'img4' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',

        // File upload & external link
        'file_upload_link' => 'nullable|file|mimes:pdf,doc,docx,zip,txt|max:10240',
        'file_link_save' => 'nullable|url|max:500',
    ]);

    // Create new Product instance
    $product = new Product();

    // Assign basic fields
    $product->title = $validated['title'];
    $product->description = $validated['description'];
    $product->category_id = $validated['category_id'];
    $product->price = $validated['price'];
    $product->rating = $validated['rating'];
    $product->user_id = Auth::id();

    // Handle image uploads and assign
    foreach (['img1', 'img2', 'img3', 'img4'] as $imageField) {
        if ($request->hasFile($imageField) && $request->file($imageField)->isValid()) {
            $imagePath = $request->file($imageField)->store('products', 'public');
            $product->$imageField = $imagePath;
            \Log::info("Image {$imageField} stored at: " . $imagePath);
        }
        // If no file uploaded, it will remain null (default)
    }

    // Handle file upload link
    if ($request->hasFile('file_upload_link') && $request->file('file_upload_link')->isValid()) {
        $filePath = $request->file('file_upload_link')->store('product_files', 'public');
        $product->file_upload_link = $filePath;
        \Log::info("File stored at: " . $filePath);
    }

    // Handle external file link save
    if ($request->filled('file_link_save')) {
        $product->file_link_save = $validated['file_link_save'];
        \Log::info("File link saved: " . $validated['file_link_save']);
    }

    // Save the product
    $product->save();

    \Log::info('Product created successfully with ID: ' . $product->id);

    return redirect()->route('products.index')->with('success', 'Product created successfully!');
}

    public function edit($id)
{
    $product = Product::findOrFail($id);
    $categories = Category::all();
    return Inertia::render('Products/Edit', [
        'product' => $product,
        'categories' => $categories,
        'isEdit' => true,
    ]);
}

public function update(Request $request, Product $product)
{
    \Log::info('Update method called', $request->all());
    \Log::info('Files received:', array_keys($request->allFiles()));

    $validated = $request->validate([
        'title' => 'required|string|max:255',
        'description' => 'required|string',
        'category_id' => 'required|exists:categories,id',
        'price' => 'required|numeric|min:0',
        'rating' => 'required|numeric|min:0|max:5',

        'img1' => 'nullable|image',
        'img2' => 'nullable|image',
        'img3' => 'nullable|image',
        'img4' => 'nullable|image',

        'file_upload_link' => 'nullable|file',
        'file_link_save' => 'nullable|url|max:500',
    ]);

    // Update basic fields
    $product->title = $validated['title'];
    $product->description = $validated['description'];
    $product->category_id = $validated['category_id'];
    $product->price = $validated['price'];
    $product->rating = $validated['rating'];
    $product->user_id = Auth::id();
    // Handle image uploads and delete old images
    foreach (['img1', 'img2', 'img3', 'img4'] as $imageField) {
        if ($request->hasFile($imageField) && $request->file($imageField)->isValid()) {
            // Delete old image if exists
            if ($product->$imageField) {
                \Storage::disk('public')->delete($product->$imageField);
                \Log::info("Deleted old image: " . $product->$imageField);
            }
            // Store new image
            $imagePath = $request->file($imageField)->store('products', 'public');
            $product->$imageField = $imagePath;
            \Log::info("Stored new image: " . $imagePath);
        }
        // If no new file, keep the existing value
    }

    // Handle file upload and delete old file
    if ($request->hasFile('file_upload_link') && $request->file('file_upload_link')->isValid()) {
        // Delete old file if exists
        if ($product->file_upload_link) {
            \Storage::disk('public')->delete($product->file_upload_link);
            \Log::info("Deleted old file: " . $product->file_upload_link);
        }
        // Store new file
        $filePath = $request->file('file_upload_link')->store('product_files', 'public');
        $product->file_upload_link = $filePath;
        \Log::info("Stored new file: " . $filePath);
    }

    // Handle external file link
    $product->file_link_save = $request->input('file_link_save', null);

    // Save updates
    $product->save();

    \Log::info('Product updated successfully');

    return redirect()->route('products.index')->with('success', 'Product updated successfully!');
}


 public function destroy($id)
{
    $product = Product::findOrFail($id);

    // ✅ Delete images if exist
    foreach (['img1', 'img2', 'img3', 'img4'] as $img) {
        if (!empty($product->$img) && Storage::disk('public')->exists($product->$img)) {
            Storage::disk('public')->delete($product->$img);
        }
    }

    // ✅ Delete uploaded file if exist
    if (!empty($product->file_upload_link) && Storage::disk('public')->exists($product->file_upload_link)) {
        Storage::disk('public')->delete($product->file_upload_link);
    }

    // ✅ file_link_save is external link, no need to delete from storage (just remove DB)
    $product->delete();

    return redirect()
        ->route('products.index')
        ->with('success', 'Product deleted successfully!');
}


public function product_view($id)
{  
    $islogin = false;
        $name="Guest";
        $download=0;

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

                $download= DB::table('invoice_itemsbos')
    ->where('product_id', '=', $id)
    ->where('customer_id', '=', $customer->id)
    ->get()->count();
        } else {
            $sessionCart = Session::get('cart', []);
            $carts = collect($sessionCart)->map(function ($item) {
                $item['product'] = Product::find($item['product_id']);
                return $item;
            });
        }
    $product = Product::with('user')->findOrFail($id);
    $category=Category::all();

    return Inertia::render('products', [
        'product' => $product,
        'download' => $download,
        'appName' => config('app.name') ,
        'carts' => $carts,
        'isLogin' => $islogin, // ✅ send correct value
        'customer'=>$name,
        'category'=>$category,
    ]);
}

public function category_view($categoryId)
{
    $islogin = false;
    $name = "Guest";

    if (Auth::guard('customer')->check()) {
        $islogin = true;
        $customer = Auth::guard('customer')->user();
        $name = $customer->name;

        $carts = Cart::with('product')
            ->where('customer_id', $customer->id)
            ->get()
            ->map(function ($item) {
                return [
                    'customer_id' => $item->customer_id,
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                ];
            });
    } else {
        $sessionCart = Session::get('cart', []);
        $carts = collect($sessionCart)->map(function ($item) {
            $item['product'] = Product::find($item['product_id']);
            return $item;
        });
    }

    $products = Product::with('category')
        ->where('category_id', $categoryId)
        ->get();
    $category=Category::all();
    $categorys = Category::find($categoryId);
$category_name = $categorys ? $categorys->name : null;
    return Inertia::render('category_view', [
        'products' => $products,
        'carts' => $carts,
        'isLogin' => ['isLogin' => $islogin], // matches { isLogin: Boolean }
        'customer' => ['customer' => $name], // matches { customer: string }
        'category_name'=>$category_name,
        'category'=>$category,
    ]);
}

public function search($searchTerm = '')
{   
    $islogin = false;
    $name = "Guest";

    if (Auth::guard('customer')->check()) {
        $islogin = true;
        $customer = Auth::guard('customer')->user();
        $name = $customer->name;

        $carts = Cart::with('product')
            ->where('customer_id', $customer->id)
            ->get()
            ->map(function ($item) {
                return [
                    'customer_id' => $item->customer_id,
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                ];
            });
    } else {
        $sessionCart = Session::get('cart', []);
        $carts = collect($sessionCart)->map(function ($item) {
            $item['product'] = Product::find($item['product_id']);
            return $item;
        });
    }
    
$category = Category::all();
    $products = Product::query()
        ->when($searchTerm, function ($query, $searchTerm) {
            $query->where('title', 'LIKE', "%{$searchTerm}%")
                  ->orWhere('description', 'LIKE', "%{$searchTerm}%");
        })
        ->get();
        

    return Inertia::render('ProductSearch', [   // Note the component name here
        'products' => $products,
        'searchTerm' => $searchTerm,
            'category' => $category,
            'carts' => $carts,
            'isLogin' => $islogin, // ✅ send correct value
            'customer'=>$name,
    ]);
}

 public function searchcatView(Request $request){
    $islogin = false;
    $name = "Guest";

    if (Auth::guard('customer')->check()) {
        $islogin = true;
        $customer = Auth::guard('customer')->user();
        $name = $customer->name;

        $carts = Cart::with('product')
            ->where('customer_id', $customer->id)
            ->get()
            ->map(function ($item) {
                return [
                    'customer_id' => $item->customer_id,
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                ];
            });
    } else {
        $sessionCart = Session::get('cart', []);
        $carts = collect($sessionCart)->map(function ($item) {
            $item['product'] = Product::find($item['product_id']);
            return $item;
        });
    }
    
                        $category = Category::all();
                        $query = Product::query();
                        $searchTtt=$request->search_form;

                        if ($request->search_form) {
                            $query->where('title', 'like', '%' . $request->search_form . '%');
                        }

                        if ($request->category_id) {
                            $query->where('category_id', $request->category_id);
                        }

                        $products = $query->get();
         
                        return Inertia::render('SearchView', [
                            'products' => $products,
                            'filters' => $request->only(['search_form', 'category_id']),
                            'category' => $category,
                            'carts' => $carts,
                            'isLogin' => $islogin, // ✅ send correct value
                            'customer'=>$name,
                            'search'=>$searchTtt,
                                        ]);
}
public function product_all(){
 $islogin = false;
    $name = "Guest";

    if (Auth::guard('customer')->check()) {
        $islogin = true;
        $customer = Auth::guard('customer')->user();
        $name = $customer->name;

        $carts = Cart::with('product')
            ->where('customer_id', $customer->id)
            ->get()
            ->map(function ($item) {
                return [
                    'customer_id' => $item->customer_id,
                    'product_id' => $item->product_id,
                    'quantity' => $item->quantity,
                ];
            });
    } else {
        $sessionCart = Session::get('cart', []);
        $carts = collect($sessionCart)->map(function ($item) {
            $item['product'] = Product::find($item['product_id']);
            return $item;
        });
    }
    
                        $category = Category::all();
                      $products = Product::latest()->get();
         
                        return Inertia::render('ProductBox', [
                            'products' => $products,
                            'category' => $category,
                            'carts' => $carts,
                            'isLogin' => $islogin, // ✅ send correct value
                            'customer'=>$name,
                            ]);
}


}