import React, { useState } from 'react';
import { Head, Link, usePage, router } from '@inertiajs/react';
import Layout from '@/layouts/MainLayout';

interface Product {
  id: number;
  title: string;
  img1?: string | null;
  price: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface Customer {
  customer: string;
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

interface IsLogin {
  isLogin: boolean;
}

const CartView: React.FC = () => {
  // Destructure props from Inertia page props with correct types
  const { cart, appName, isLogin, customer, category } = usePage().props as {
    cart: CartItem[];
    appName: string;
    isLogin: IsLogin;
    customer: Customer;
    category: Category[];
  };
  
  const [products, setProducts] = useState<CartItem[]>(cart);
  const [isClearing, setIsClearing] = useState(false);

  // Increase or decrease quantity, min 1
  const handleQuantityChange = (id: number, delta: number) => {
    setProducts(prev =>
      prev.map(item =>
        item.product.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  // Set quantity from input box
  const handleInputChange = (id: number, value: string) => {
    const num = parseInt(value);
    setProducts(prev =>
      prev.map(item =>
        item.product.id === id
          ? { ...item, quantity: isNaN(num) || num < 1 ? 1 : num }
          : item
      )
    );
  };

  // Remove a product from cart (backend sync)
  const handleRemove = (id: number) => {
    router.delete(`/cart/remove/${id}`, {
      onSuccess: () => setProducts(prev => prev.filter(p => p.product.id !== id)),
      onError: () => alert('Failed to remove item. Please try again.'),
    });
  };

  // Clear entire cart with confirmation
  const handleClearAll = () => {
    if (!window.confirm('Are you sure you want to clear the entire cart?')) return;

    setIsClearing(true);
    router.delete('/cart/clear', {
      onSuccess: () => setProducts([]),
      onFinish: () => setIsClearing(false),
    });
  };

  // Calculate total price
const calculateTotal = () => {
   const total= products
        .reduce((total, item) => total + Number(item.product.price), 0)
        .toLocaleString();
        return total;
};


  return (
    <Layout carts={products} isLogin={isLogin} customer={customer} category={category}>
      <Head title={`Cart | ${appName}`} />
      <div className="container py-4 margin_top_all_box">
        <div className="text-center mb-4">
          <h2>Shop Cart</h2>
        </div>

        {products.length === 0 ? (
          <p className="text-center">Your cart is empty.</p>
        ) : (
          <div className="table_box table-responsive">
            <table className="table table-bordered text-center align-middle">
              <thead className="table-dark">
                <tr>
                  <th scope="col">Photo</th>
                  <th scope="col">Product</th>
                  <th scope="col">Price</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {products.map(({ product, quantity }) => (
                  <tr key={product.id}>
                    <td>
                      <div className="product-img-box position-relative">
                        <button
                          type="button"
                          tabIndex={0}
                          aria-label={`Remove ${product.title} from cart`}
                          className="remove-btn position-absolute top-0 end-0 btn btn-sm btn-danger"
                          onClick={() => handleRemove(product.id)}
                        >
                          &times;
                        </button>
                        <img
                          src={product.img1 ? `/storage/${product.img1}` : '/img/default.jpg'}
                          alt={product.title || 'Product image'}
                          style={{ maxWidth: '100px', height: 'auto' }}
                        />
                      </div>
                    </td>
                    <td>{product.title}</td>
                    <td>{product.price.toLocaleString()} Tk</td>
                    <td>
                      <div className="quantity-controls d-flex justify-content-center align-items-center gap-1">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          aria-label={`Decrease quantity of ${product.title}`}
                          onClick={() => handleQuantityChange(product.id, -1)}
                        >
                          −
                        </button>
                        <input
                          type="number"
                          min={1}
                          className="form-control text-center"
                          style={{ width: '60px' }}
                          value={quantity}
                          aria-label={`Quantity of ${product.title}`}
                          onChange={e => handleInputChange(product.id, e.target.value)}
                        />
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-secondary"
                          aria-label={`Increase quantity of ${product.title}`}
                          onClick={() => handleQuantityChange(product.id, 1)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>{(product.price * quantity).toLocaleString()} Tk</td>
                  </tr>
                ))}
              </tbody>

              <tfoot>
                <tr>
                  <td colSpan={4} className="text-end fw-bold fs-5">
                    Total:
                  </td>
                  <td className="fw-bold fs-5">{calculateTotal()} Tk</td>

                </tr>
              </tfoot>
            </table>
          </div>
        )}

        <div className="text-center mt-4">
          <Link href="/checkout" className="button_box me-2 btn btn-primary">
            <i className="fa fa-shopping-bag me-2" />
            Continue Shopping
          </Link>
          <button
            type="button"
            className="button_box btn btn-danger"
            onClick={handleClearAll}
            disabled={isClearing || products.length === 0}
          >
            <i className="fa fa-trash me-2" />
            {isClearing ? 'Clearing...' : 'Clear All'}
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default CartView;
