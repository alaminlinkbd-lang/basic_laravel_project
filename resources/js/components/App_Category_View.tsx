import React from 'react';
import { Link } from '@inertiajs/react';

interface Category_name{
    category_name:string;
}
interface Category {
  id: number;
  name: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
  img1?: string | null;
  category?: Category;
}

interface Props {
  products: Product[];
  category_name:Category_name;
}

const Category_Data_View: React.FC<Props> = ({ products,category_name }) => {
  if (!products || products.length === 0) {
    return <div>No products found in this category.</div>;
  }

  return (
    <div className="container mt-4 mt-5">
      <div className="row mt-5">
          <div className="heading_ad_box d-flex justify-content-center align-items-center text-center mt-5 pt-5">
             <h1>{category_name}</h1>
          </div>
        {products.map((product) => (
          <div key={product.id} className="col-md-3 mb-4 mt-5">
            <div className="card h-100">
              <Link href={`/product_view/${product.id}`}>
                <img
                  src={product.img1 ? `/storage/${product.img1}` : "/img/default.jpg"}
                  className="card-img-top"
                  alt={product.title}
                />
              </Link>
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text text-muted">
                  Category: {product.category?.name || "Uncategorized"}
                </p>
                <p className="fw-bold">{product.price} TK</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category_Data_View;
