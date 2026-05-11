import Layout from '@/layouts/MainLayout';
import { Head, useForm } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';

interface Customer {
  customer: string;
}

interface Cart {
  customer_id: number;
  product_id: number;
  quantity: number;
}

interface isLogin {
  isLogin: boolean;
}

interface Category {
  id: number;
  name: string;
}

interface CartItem {
  id: number;
  product: { title: string; price: number };
  quantity: number;
}

interface Customers {
  id: number;
  name: string;
  email: string;
}

interface Props {
  cartItems: CartItem[];
  totalPrice: number;
  customers: Customers;
  carts: Cart[];
  isLogin: isLogin;
  customer: Customer;
  category: Category[];
}

type PaymentMethod = 'bkash' | 'nagad' | 'cod';

const CheckoutPayment: React.FC<Props> = ({
  cartItems,
  totalPrice,
  customers,
  carts,
  isLogin,
  customer,
  category,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bkash');
  const [isMobile, setIsMobile] = useState(false);

  const { data, setData, post, processing, errors, reset } = useForm({
    payment_method: 'bkash' as PaymentMethod,
    bkash_number: '',
    bkash_trx: '',
    nagad_number: '',
    nagad_trx: '',
    address: '',
    screenshot: null as File | null,
  });

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    setData('payment_method', paymentMethod);
    setData('bkash_number', '');
    setData('bkash_trx', '');
    setData('nagad_number', '');
    setData('nagad_trx', '');
    setData('screenshot', null);
  }, [paymentMethod, setData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/checkout/submit', {
      forceFormData: true,
      preserveScroll: true,
      onSuccess: () => reset(),
    });
  };

  return (
    <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
      <Head title="Checkout & Payment" />
      <div
        className="mt-5 mainpagbox py-5 container"
        style={isMobile ? { width: '100vw' } : { width: '40vw', marginTop: '25px' }}
      >
        <h3 className="mb-4 text-center mt-5">Checkout & Payment</h3>
        {errors.error && (
          <div className="alert alert-danger" role="alert">
            {errors.error}
          </div>
        )}

        <div className="mb-4">
          <div>
            Customer: <strong>{customers.name}</strong>
          </div>
          <div>
            <strong>Total: {totalPrice.toLocaleString()} Tk</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit} encType="multipart/form-data" noValidate>
          {/* Address */}
          <div className="mb-3">
            <label htmlFor="address" className="form-label">
              Shipping Address
            </label>
            <input
              id="address"
              type="text"
              className={`form-control ${errors.address ? 'is-invalid' : ''}`}
              value={data.address}
              onChange={(e) => setData('address', e.target.value)}
              required
            />
            {errors.address && <div className="invalid-feedback">{errors.address}</div>}
          </div>

          {/* Payment Method */}
          <div className="mb-3">
            <label htmlFor="payment_method" className="form-label">
              Payment Method
            </label>
            <select
              id="payment_method"
              className={`form-select ${errors.payment_method ? 'is-invalid' : ''}`}
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
            >
              <option value="bkash">bKash</option>
              <option value="nagad">Nagad</option>
              <option value="cod">Cash on Delivery</option>
            </select>
            {errors.payment_method && (
              <div className="invalid-feedback">{errors.payment_method}</div>
            )}
          </div>

          {/* bKash */}
          {paymentMethod === 'bkash' && (
            <div className="mb-3">
              <h5>bKash Personal Number: 017xxxxxxxxx</h5>
              <input
                className={`form-control mb-2 ${errors.bkash_number ? 'is-invalid' : ''}`}
                placeholder="bKash Number"
                value={data.bkash_number}
                onChange={(e) => setData('bkash_number', e.target.value)}
                required
              />
              {errors.bkash_number && (
                <div className="invalid-feedback">{errors.bkash_number}</div>
              )}

              <input
                className={`form-control mb-2 ${errors.bkash_trx ? 'is-invalid' : ''}`}
                placeholder="Transaction ID"
                value={data.bkash_trx}
                onChange={(e) => setData('bkash_trx', e.target.value)}
                required
              />
              {errors.bkash_trx && <div className="invalid-feedback">{errors.bkash_trx}</div>}
            </div>
          )}

          {/* Nagad */}
          {paymentMethod === 'nagad' && (
            <div className="mb-3">
              <h5>Nagad Personal Number: 017xxxxxxxxx</h5>
              <input
                className={`form-control mb-2 ${errors.nagad_number ? 'is-invalid' : ''}`}
                placeholder="Nagad Number"
                value={data.nagad_number}
                onChange={(e) => setData('nagad_number', e.target.value)}
                required
              />
              {errors.nagad_number && (
                <div className="invalid-feedback">{errors.nagad_number}</div>
              )}

              <input
                className={`form-control mb-2 ${errors.nagad_trx ? 'is-invalid' : ''}`}
                placeholder="Transaction ID"
                value={data.nagad_trx}
                onChange={(e) => setData('nagad_trx', e.target.value)}
                required
              />
              {errors.nagad_trx && <div className="invalid-feedback">{errors.nagad_trx}</div>}
            </div>
          )}

          {/* Cash on Delivery */}
          {paymentMethod === 'cod' && (
            <div className="alert alert-info mb-3">
              You will pay {totalPrice.toLocaleString()} Tk when your order is delivered.
            </div>
          )}

          <button type="submit" className="btn btn-primary w-100 py-2" disabled={processing}>
            {processing ? 'Processing...' : `Confirm Order (${totalPrice.toLocaleString()} Tk)`}
          </button>
        </form>

        {/* Order Summary */}
        <div className="mt-4">
          <h4>Order Summary</h4>
          <ul className="list-group">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span>
                  {item.product.title} <small>× {item.quantity}</small>
                </span>
                <span className="fw-bold">
                  {(item.product.price * item.quantity).toLocaleString()} Tk
                </span>
              </li>
            ))}
            <li className="list-group-item d-flex justify-content-between align-items-center fw-bold">
              <span>Total</span>
              <span>{totalPrice.toLocaleString()} Tk</span>
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default CheckoutPayment;
