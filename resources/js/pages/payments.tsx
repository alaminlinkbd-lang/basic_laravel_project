import React, { useEffect, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import Layout from '@/layouts/MainLayout';

const CheckoutPayment: React.FC = () => {
  const subtotal = 1000;
  const tax = 50;
  const total = subtotal + tax;

  const [paymentMethod, setPaymentMethod] = useState('card');

  const { data, setData, post, processing, errors } = useForm({
    payment_method: 'card',
    bkash_number: '',
    bkash_trx: '',
    nagad_number: '',
    nagad_trx: '',
    screenshot: null as File | null,
  });

  const handlePaymentMethodChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const method = e.target.value;
    setPaymentMethod(method);
    setData('payment_method', method);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setData('screenshot', e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(route('checkout.submit'));
  };
  
    const [isMobile, setIsMobile] = useState(false);
  
    useEffect(() => {
      const handleResize = () => {
        setIsMobile(window.innerWidth <= 768);
      };
      handleResize();
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }, []);

  return (
    <>
   <Layout>
    <div className="mt-5" style={isMobile ? {} : {display:"flex", justifyContent:'center',alignItems:'center' }}>
        
      <Head title="Checkout" />
      <div className="container mainpagbox py-5 mt-5" style={isMobile ? {width: "100vw"} :{width: "40vw"}}>
        <h3 className="text-center mb-4">Checkout & Payment</h3>

        <div className="mb-4">
          <div>Subtotal: {subtotal} Tk</div>
          <div>Tax: {tax} Tk</div>
          <div><strong>Total: {total} Tk</strong></div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Payment Method Select */}
          <div className="mb-3">
            <label>Select Payment Method</label>
            <select
              className="form-select"
              value={paymentMethod}
              onChange={handlePaymentMethodChange}
            >
              <option value="card">Card</option>
              <option value="bkash">bKash</option>
              <option value="nagad">Nagad</option>
              <option value="cod">Cash on Delivery</option>
            </select>
          </div>

          {/* Card Payment */}
          {paymentMethod === 'card' && (
            <div className="mb-3">
              <input className="form-control mb-2" placeholder="Card Name" />
              <input className="form-control mb-2" placeholder="Card Number" />
              <input className="form-control mb-2" placeholder="Expiry" />
              <input className="form-control mb-2" placeholder="CVV" />
            </div>
          )}

          {/* bKash Payment */}
          {paymentMethod === 'bkash' && (
            <div className="mb-3">
              <h5>bKash Personal Number: 017xxxxxxxxx</h5>
              <input
                className="form-control mb-2"
                placeholder="bKash Number"
                value={data.bkash_number}
                onChange={(e) => setData('bkash_number', e.target.value)}
              />
              <input
                className="form-control mb-2"
                placeholder="Transaction ID"
                value={data.bkash_trx}
                onChange={(e) => setData('bkash_trx', e.target.value)}
              />
              <label className="form-label">Upload Screenshot</label>
              <input
                type="file"
                className="form-control"
                onChange={handleFileChange}
              />
            </div>
          )}

          {/* Nagad Payment */}
          {paymentMethod === 'nagad' && (
            <div className="mb-3">
              <h5>Nagad Personal Number: 017xxxxxxxxx</h5>
              <input
                className="form-control mb-2"
                placeholder="Nagad Number"
                value={data.nagad_number}
                onChange={(e) => setData('nagad_number', e.target.value)}
              />
              <input
                className="form-control mb-2"
                placeholder="Transaction ID"
                value={data.nagad_trx}
                onChange={(e) => setData('nagad_trx', e.target.value)}
              />
              <label className="form-label">Upload Screenshot</label>
              <input
                type="file"
                className="form-control"
                onChange={handleFileChange}
              />
            </div>
          )}

          {/* COD */}
          {paymentMethod === 'cod' && (
            <div className="text-success mb-3">✅ You will pay on delivery.</div>
          )}

          {/* Submit Button */}
          <button type="submit" className="btn btn-primary w-100" disabled={processing}>
            Pay {total} Tk
          </button>
        </form>
      </div>
    </div>
      </Layout>
    </>
  );
};

export default CheckoutPayment;
