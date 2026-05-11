<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\MainControllers;
use App\Http\Controllers\CustomerAuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\CheckOutBoxController;

Route::get('/run_dev', function () {
    $output = shell_exec('composer run dev 2>&1');
    return "<pre>$output</pre>";
});

Route::post('/invoices/update-status', [InvoiceController::class, 'updateStatus'])->name('invoices.update-status');
Route::get('admin',[MainControllers::class, 'admin'])->name('admin');
Route::get('/product/all', [ProductController::class, 'product_all'])->name('product_all');
Route::get('/invoice', [InvoiceController::class, 'index'])->name('invoices.index');
Route::get('/invoice/{id}', [InvoiceController::class, 'show'])->name('invoice.view');
Route::get('/invoice/{id}/download', [InvoiceController::class, 'downloadPdf'])->name('invoice.download');


Route::post('/checkout/submit', [CheckOutBoxController::class, 'processCheckout'])
    ->name('checkout.submit');
    
Route::get('/checkout', [CheckOutBoxController::class, 'checkout'])->name('checkout.form');

Route::get('/searchcatView', [ProductController::class, 'searchcatView'])->name('searchcatView');
Route::get('/search/{searchItem}', [ProductController::class, 'search'])->name('product.search');
Route::get('/category_view/{id}', [ProductController::class, 'category_view'])->name('category_view');


// // Invoice Work
// Route::middleware(['auth:customer'])->group(function () {
//     Route::get('/invoices', [InvoiceController::class, 'index'])->name('invoices.index');
//     Route::get('/invoices/create', [InvoiceController::class, 'create'])->name('invoices.create');
//     Route::post('/invoices/from-orders', [InvoiceController::class, 'storeFromOrders'])->name('invoices.storeFromOrders');
//     Route::get('/invoices/{id}', [InvoiceController::class, 'show'])->name('invoices.show');
//     Route::get('/invoices/{id}/download', [InvoiceController::class, 'downloadPdf'])->name('invoices.download');
// });


Route::get('/product_view/{id}', [ProductController::class, 'product_view'])->name('products_view');
Route::delete('/orders/{order}', [OrderController::class, 'destroy'])->name('orders.destroy');
Route::get('/myorder/{id}', [OrderController::class, 'myorder'])->name('myorder.view');
// Order Controller
 Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
// Route::get('/checkout', [OrderController::class, 'checkoutForm'])->name('checkout.form');
// Route::post('/checkout/submit', [OrderController::class, 'processCheckout'])
//     ->name('checkout.submit');

Route::get('/', [MainControllers::class, 'index'])->name('index');
Route::get('/invoicea', function () {
    return Inertia::render('invoicea');
})->name('invoicea');
Route::get('/payments', function () {
    return Inertia::render('payments');
})->name('payments');

Route::get('/products', function () {
    return Inertia::render('products');
})->name('products');


Route::get('/home', function () {
    return Inertia::render('home');
})->name('home');

Route::get('/ordert', function () {
    return Inertia::render('Orders/MyOrderTrack');
})->name('MyOrderTrack');
//  Cart box-------------------------------------------
Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
Route::post('/cart/add', [CartController::class, 'store'])->name('cart.add');
Route::delete('/cart/remove/{product}', [CartController::class, 'destroy'])->name('cart.remove');
Route::delete('/cart/clear', [CartController::class, 'clear'])->name('cart.clear');
Route::delete('/cart/removeremove/{id}', [MainControllers::class, 'session'])->name('session.remove');

// Customer Panel
Route::get('/customer/register', [CustomerAuthController::class, 'showRegister'])->name('customer.register.page');
Route::post('/customer/register', [CustomerAuthController::class, 'register'])->name('customer.register');

Route::get('/customer/login', [CustomerAuthController::class, 'showLogin'])->name('customer.login.page');
Route::post('/customer/login', [CustomerAuthController::class, 'login'])->name('customer.login');
Route::get('/customer/login2', [CustomerAuthController::class, 'showLogin2'])->name('customer.login.page2');
Route::post('/customer/login2', [CustomerAuthController::class, 'login2'])->name('customer.login2');
Route::get('/customer/logout', [CustomerAuthController::class, 'logout'])->name('customer.logout');

// CRUD
Route::get('/customers', [CustomerAuthController::class, 'index'])->name('customers.index');
Route::get('/customers/{customer}/edit', [CustomerAuthController::class, 'edit'])->name('customers.edit');
Route::put('/customers/{customer}', [CustomerAuthController::class, 'update'])->name('customers.update');
Route::delete('/customers/{customer}', [CustomerAuthController::class, 'destroy'])->name('customers.destroy');

// Product
Route::middleware('auth:customer')->group(function () {

});

Route::middleware(['auth', 'verified'])->group(function () {
   
Route::get('dashboard',[UserController::class, 'dashboard'])->name('dashboard');
    
Route::get('/products/index', [ProductController::class, 'index'])->name('products.index');
Route::get('/products/create', [ProductController::class, 'create'])->name('products.create');
Route::post('/products', [ProductController::class, 'store'])->name('products.store');
Route::get('/products/{id}/edit', [ProductController::class, 'edit'])->name('products.edit');
Route::put('/products/{id}', [ProductController::class, 'update'])->name('products.update');
Route::delete('/products/{id}', [ProductController::class, 'destroy'])->name('products.destroy');
// Category
Route::get('/categories/index', [CategoryController::class, 'index'])->name('categories.index');
Route::get('/categories/create', [CategoryController::class, 'create'])->name('categories.create');
Route::post('/categories', [CategoryController::class, 'store'])->name('categories.store');
Route::get('/categories/{category}/edit', [CategoryController::class, 'edit'])->name('categories.edit');
Route::put('/categories/{category}', [CategoryController::class, 'update'])->name('categories.update');
Route::delete('/categories/{category}', [CategoryController::class, 'destroy'])->name('categories.destroy');
// Cart Use

 Route::get('/user_box', [UserController::class, 'user_box'])->name('user_box');
   
   
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
