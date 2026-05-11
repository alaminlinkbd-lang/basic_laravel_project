import React from 'react';
import Layout from '@/layouts/MainLayout';
import Category_Data_View from '@/components/App_Category_View';
interface Category_name{
    category_name:string;
}
interface Cart {
  customer_id: number;
  product_id: number;
  quantity: number;
}

interface Category {
  id: number;
  name: string;
}

interface Product {
  id: number;
  title: string;
  description: string;
  category_id: number;
  price: number;
  rating: number;
  user_id: number;
  img1?: string | null;
  category?: Category; // comes from with('category')
}

interface Customers {
  id: number;
  name: string;
  email?: string;
  // add other customer fields if needed
}

interface PageProps {
  carts: Cart[];
  isLogin: boolean;
  customers: Customers | null; // fixed: now it's an object or null
  products: Product[];
  category_name:Category_name;
  category:Category;
}

const Category_View: React.FC<PageProps> = ({ carts, isLogin, customer, products , category_name,category}) => {
  return (
    <Layout carts={carts} isLogin={isLogin} customer={customer.name} category={category}>
      <div className='margin_top'>
      <Category_Data_View products={products} category_name={category_name}/>

      </div>
    </Layout>
  );
};

export default Category_View;
