import React from "react";
import { Head, Link, usePage } from '@inertiajs/react';
import Carousel from "@/components/App_Carosole";
import PolicyBoxes from "@/components/App_Polecy";
import ProductGrid from "@/components/App_Product";
import Heading from "@/components/App_Heading";
import Layout from "@/layouts/MainLayout";
import { BrickWall } from "lucide-react";



interface Product {
  id: number;
  title: string;
  description: string;
  category_id: number;
  price: number;
  rating: number;
  user_id: number;
  img1?: string | null;
  user?: {
    id: number;
    name: string;
  };
}
interface Customer{
  name:string;
}
interface Category {
  id:number;
  name: string;
}

interface Cart {
  customer_id: number;
  product_id: number;
  quantity: number;
}
interface isLogin{
  isLogin:boolean;
}

interface PageProps {
  products: Product[];
  appName: string;
  category: Category;
  carts:Cart[];
  isLogin:isLogin;
  customer:Customer;
}


const HomePage: React.FC = () => {
  const { products, appName, category, carts,isLogin,customer } = usePage<PageProps>().props;
  
  return (
    <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
      
      <Head title={`Home | ${appName ?? 'App'}`} />
      <Carousel category={category} products={products} />
      <PolicyBoxes />
      <Heading heading={"New Product"}/>
      <ProductGrid products={products} />
      <div className="container">
        <div className="row">
          
      <div className="d-flex justify-content-end">
      <Link href="/product/all" style={{fontSize:"20px", color:"#24BFA5"}}><BrickWall  className="me-2"/>See All</Link>
      </div>
        </div>
      </div>
      <Heading heading={"Top Product"} />
      <ProductGrid products={products} />
      
      <div className="container">
        <div className="row">
          
      <div className="d-flex justify-content-end">
      <Link href="/product/all" style={{fontSize:"20px",color:"#24BFA5" }}><BrickWall className="me-2"/>See More</Link>
      </div>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;
