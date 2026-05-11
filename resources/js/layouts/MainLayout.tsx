import React from 'react';
import { Head, Link } from '@inertiajs/react';
import NavBar from '@/components/App_NavBar';
import Footer from '@/components/App_Footer';
interface Customer{
  customer:string;
}

interface Cart {
  customer_id: number;
  product_id: number;
  quantity: number;
}

interface isLogin{
  isLogin:Boolean;
}

interface Category {
  id:number;
  name: string;
}
interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  carts: Cart[];
  isLogin:isLogin;
  customer:Customer;
  category:Category;
}

export default function Layout({ children, title = 'Welcome', carts,isLogin ,customer,category}: LayoutProps) {
  return (
    <>
      <Head title={title}>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <NavBar carts={carts} isLogin={isLogin} customer={customer} category={category}/>
      {children}
      <Footer />
    </>
  );
}
