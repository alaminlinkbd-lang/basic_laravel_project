// resources/js/Pages/CheckoutPayment.tsx
import React, { useEffect, useState } from "react";
import { Head, useForm } from "@inertiajs/react";
import Layout from "@/layouts/MainLayout";

interface CartItem {
  id: number;
  product: {
    title: string;
    price: number;
  };
  quantity: number;
}

interface Customers {
  id: number;
  name: string;
  email: string;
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

interface Customer{
  name:string;
}

interface Props {
  cartItems: CartItem[];
  totalPrice: number;
  customers: Customers;
  category: Category;
  carts:Cart[];
  isLogin:isLogin;
  customer:Customer;
}

const CheckoutPayment: React.FC<Props> = ({ cartItems, totalPrice, customers,category,carts,isLogin,customer }) => {
 
  const [paymentMethod, setPaymentMethod] = useState("Cash On Delivery");
  const { data, setData, post, processing, errors } = useForm({
    payment_method: "Cash On Delivery",
    bkash_number: "",
    bkash_trx: "",
    nagad_number: "",
    nagad_trx: "",
    address: "",
    screenshot: null as File | null,
  });

  useEffect(() => {
    setData("payment_method", paymentMethod);
  }, [paymentMethod]);

  const handlePaymentMethodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPaymentMethod(e.target.value);
  };

  // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files && e.target.files[0]) {
  //     setData("screenshot", e.target.files[0]);
  //   }
  // };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/checkout/submit');
  };

  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
      <Head title="Checkout & Payment" />
      <div
        className="mt-5 container mainpagbox py-5"
        style={isMobile ? { width: "100vw" } : { width: "40vw", margin: "auto" }}
      >
        <h3 className="text-center mb-4">Checkout & Payment</h3>

        <div className="mb-4">
          <div>Customer: <strong>{customers.name}</strong></div>
          <div>
            <strong>Total: {totalPrice.toFixed(2)} Tk</strong>
          </div>
        </div>

        <form onSubmit={handleSubmit} encType="multipart/form-data">
          {/* Shipping Address */}
          <div className="mb-3">
            <label htmlFor="address" className="form-label">Shipping Address</label>
            <input
              id="address"
              type="text"
              className={`form-control ${errors.address ? "is-invalid" : ""}`}
              value={data.address}
              onChange={(e) => setData("address", e.target.value)}
            />
            {errors.address && <div className="invalid-feedback">{errors.address}</div>}
          </div>

          {/* Payment Method */}
          <div className="mb-3">
            <label htmlFor="payment_method" className="form-label">Select Payment Method</label>
            <select
              id="payment_method"
              className="form-select"
              value={paymentMethod}
              onChange={handlePaymentMethodChange}
            >
              <option value="Cash On Delivery">Select Payment</option>
              <option value="bkash">bKash</option>
              <option value="nagad">Nagad</option>
              <option value="Cash On Delivery">Cash on Delivery</option>
            </select>
          </div>

          {/* Conditionally render payment inputs */}
          {paymentMethod === "Cash On Delivery" && (
            <>
              <input className="form-control mb-2" placeholder="Card Name" />
              <input className="form-control mb-2" placeholder="Card Number" />
              <input className="form-control mb-2" placeholder="Expiry" />
              <input className="form-control mb-2" placeholder="CVV" />
            </>
          )}

          {paymentMethod === "bkash" && (
            <div className="mb-3">
              <h5>bKash Personal Number: 017xxxxxxxxx</h5>
              <input
                className="form-control mb-2"
                placeholder="bKash Number"
                value={data.bkash_number}
                onChange={(e) => setData("bkash_number", e.target.value)}
              />
              <input
                className="form-control mb-2"
                placeholder="Transaction ID"
                value={data.bkash_trx}
                onChange={(e) => setData("bkash_trx", e.target.value)}
              />
              <label className="form-label">Upload Screenshot</label>
              {/* <input
                type="file"
                className="form-control"
                onChange={handleFileChange}
              /> */}
            </div>
          )}

          {paymentMethod === "nagad" && (
            <div className="mb-3">
              <h5>Nagad Personal Number: 017xxxxxxxxx</h5>
              <input
                className="form-control mb-2"
                placeholder="Nagad Number"
                value={data.nagad_number}
                onChange={(e) => setData("nagad_number", e.target.value)}
              />
              <input
                className="form-control mb-2"
                placeholder="Transaction ID"
                value={data.nagad_trx}
                onChange={(e) => setData("nagad_trx", e.target.value)}
              />
              {/* <label className="form-label">Upload Screenshot</label>
              <input
                type="file"
                className="form-control"
                onChange={handleFileChange}
              /> */}
            </div>
          )}

          {paymentMethod === "Cash On Delivery" && (
            <div className="text-success mb-3">✅ You will pay on delivery.</div>
          )}

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={processing}
          >
            Pay {totalPrice.toFixed(2)} Tk
          </button>
        </form>

        <div className="mt-4">
          <h4>Cart Items</h4>
          <ul className="list-group">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {item.product.title} × {item.quantity}
                <span>{(item.product.price * item.quantity).toFixed(2)} Tk</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default CheckoutPayment;
