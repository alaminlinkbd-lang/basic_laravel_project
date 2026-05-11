import React from 'react';
import { usePage, Head, Link } from '@inertiajs/react';
import Layout from '@/layouts/MainLayout';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  img1?: string | null;
}

interface Category {
  id: number;
  name: string;
}

interface Cart {
  customer_id: number;
  product_id: number;
  quantity: number;
}

interface isLogin {
  isLogin: boolean;
}

interface Customer {
  name: string;
}


interface Search {
  search: string;
}

interface Props {
  products: Product[];
  searchTerm: string;
  category: Category;
  carts: Cart[];
  isLogin: isLogin;
  customer: Customer;
  search:Search;
}

const SearchView: React.FC = () => {
  const { products, searchTerm, category, carts, isLogin, customer,search } = usePage().props as Props;

  return (
    <>
      <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
        <Head title={`Search results for "${searchTerm}"`} />
        <div className="container margin_top">
          <h2 className="mb-4">Search Results for: "{search}"</h2>
          <div className="row">
            {products.length === 0 && (
              <p className="text-center">No products found.</p>
            )}
            {products.map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                <div className="card h-100">
                  <Link href={`/product_view/${product.id}`}>
                    <img
                      src={product.img1 ? `/storage/${product.img1}` : "/img/default.jpg"}
                      className="card-img-top"
                      alt={product.title}
                      style={{ objectFit: 'cover', height: '200px' }}
                    />
                  </Link>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{product.title}</h5>
                    <p className="fw-bold mt-auto">{product.price} TK</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    </>
  );
};

export default SearchView;
