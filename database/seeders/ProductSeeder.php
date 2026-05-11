<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

class ProductSeeder extends Seeder
{
    public function run()
    {
        // Clear existing products
        Product::truncate();

        // Create a products directory if it doesn't exist
        if (!Storage::exists('public/products')) {
            Storage::makeDirectory('public/products');
        }

        $products = [
            [
                'title' => 'Premium Design Toolkit',
                'description' => 'Complete collection of UI components for modern web applications',
                'category' => 'Design Tools',
                'price' => 49.99,
                'users' => 1250,
                'rating' => 4.7,
                'total_download' => 8450,
            ],
            [
                'title' => 'Code Optimizer Pro',
                'description' => 'Advanced code optimization tool for JavaScript and PHP developers',
                'category' => 'Development Tools',
                'price' => 89.99,
                'users' => 870,
                'rating' => 4.5,
                'total_download' => 4200,
            ],
            [
                'title' => 'Marketing Analytics Suite',
                'description' => 'Comprehensive analytics platform for digital marketers',
                'category' => 'Marketing Tools',
                'price' => 129.99,
                'users' => 2300,
                'rating' => 4.8,
                'total_download' => 15600,
            ],
            [
                'title' => 'Project Management Dashboard',
                'description' => 'All-in-one project management solution for teams',
                'category' => 'Productivity',
                'price' => 29.99,
                'users' => 4500,
                'rating' => 4.6,
                'total_download' => 28700,
            ],
            [
                'title' => 'AI Content Generator',
                'description' => 'Artificial intelligence powered content creation tool',
                'category' => 'Writing Assistants',
                'price' => 59.99,
                'users' => 3100,
                'rating' => 4.4,
                'total_download' => 18200,
            ],
        ];

        foreach ($products as $productData) {
            // Create a copy of sample image for each product
            $imagePath = 'public/products/product_' . uniqid() . '.jpg';
            Storage::copy('public/sample-product.jpg', $imagePath);

            Product::create([
                'title' => $productData['title'],
                'description' => $productData['description'],
                'category' => $productData['category'],
                'price' => $productData['price'],
                'picture' => str_replace('public/', '', $imagePath),
                'users' => $productData['users'],
                'rating' => $productData['rating'],
                'total_download' => $productData['total_download'],
            ]);
        }
    }
}