// components/App_Product.tsx
import { Link } from "@inertiajs/react";
import React, { useRef } from "react";
import AddToCartButton from "./AddToCartButton";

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

interface CarouselProps {
  products?: { data: Product[] }; // made optional to avoid crash
}

const ProductGrid: React.FC<CarouselProps> = ({ products }) => {
  const cartBtnRef = useRef<HTMLButtonElement | null>(null);
  if (!products || !products.data) {
    return <div>Loading...</div>; // loading/fallback UI
  }

  return (
    <div className="container">
      <div className="row">
        <div className="grid_container">
           {/* cart button */}
      {/* cart button */}
      <button ref={cartBtnRef} style={{
    position: "fixed",
    top: "14px",
    right: "150px",
    opacity:"0",
  }}>
        
      </button>
          {products.data.map((product,i) => (
            <Link href={`/product_view/${product.id}`} key={i}>
              <div className="grid_item">
                <img
                  className="item_img"
                  src={
                    product.img1
                      ? `/storage/${product.img1}`
                      : "/img/default.jpg" // fallback image if none
                  }
                  alt={product.title}
                />
                <div className="backgroundshadow grid_box_item"></div>
                <i className="fa-regular fa-eye grid_box_item"></i>
     

      {/* product button */}
      <AddToCartButton productId={product.id} cartBtnRef={cartBtnRef}>
        <button className="addcartshowaddbox">
          <i className="fa fa-cart-arrow-down"></i>
        </button>
      </AddToCartButton>
     <div>

    </div>

                
                <p className="price grid_box_item">{product.price} TK</p>
                <h3 className="grid_box_item box_title">{product.title}</h3>
                <div className="user_item_box grid_box_item">
                  <img
                    src="/img/happy-man-ai-generated-portrait-user-profile_1119669-1.avif"
                    className="user_img_box_a"
                    alt="User"
                  />
                  <p>Create: {product.user.name}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;
