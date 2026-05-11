<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Product;
use App\Models\Category;
use App\Models\Order;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;

class UserController extends Controller
{
    public function user_box()
    {
        $users = User::latest()->get();

        return Inertia::render('user/user_box', [
            'users' => $users
        ]);
    }
 public function dashboard()
{
    $users = User::count();
    $products = Product::count();
    $categories = Category::count();
    $perPage = 10;
    $page = request('page', 1);
    $next_page = ($page + 1);
    $offset = ($page - 1) * $perPage;

    $invoices = collect(DB::select("
        SELECT i.id as invoice_id, i.order_id, i.invoice_date, i.total, i.status,
               o.address, o.payment_method,
               c.name as customer_name, c.email as customer_email,
               GROUP_CONCAT(p.title SEPARATOR ', ') as product_names
        FROM invoicesbos i
        JOIN ordersbos o ON i.order_id = o.id
        JOIN customers c ON o.customer_id = c.id
        JOIN invoice_itemsbos ii ON i.id = ii.invoice_id
        JOIN products p ON ii.product_id = p.id
        GROUP BY i.id, i.order_id, i.invoice_date, i.total, i.status,
                 o.address, o.payment_method, c.name, c.email
        ORDER BY i.id DESC
        LIMIT $perPage OFFSET $offset
    "));

    // Count total invoices for pagination
    $total = DB::table('invoicesbos')->count();
    $lastPage = ceil($total / $perPage);
    return Inertia::render('dashboard', [
        'users' => $users,
        'products' => $products,
        'category' => $categories,
        'invoices' => $invoices,
        'pagination' => [
            'current_page' => $page,
            'last_page' => $lastPage,
            'per_page' => $perPage,
            'total' => $total,
            'next_page' => $next_page,
        ]
    ]);
}

}
