import React, { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import Layout from '@/layouts/MainLayout';

type Order = {
  id: number;
  product?: { id: number; title: string; img1?: string | null };
  quantity: number;
  price: number;
};

export default function CreateFromOrders() {
  const { orders } = usePage().props as { orders: Order[] };
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (id: number) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const submit = () => {
    router.post(route('invoices.storeFromOrders'), { order_ids: selected });
  };

  const subtotal = orders
    .filter(o => selected.includes(o.id))
    .reduce((s, o) => s + o.price * o.quantity, 0);

  return (
    <Layout>
      <div className="container py-4">
        <h2>Create Invoice from Orders</h2>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Select</th><th>Order ID</th><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && <tr><td colSpan={6} className="text-center">No orders available to invoice.</td></tr>}
            {orders.map(o => (
              <tr key={o.id}>
                <td><input type="checkbox" checked={selected.includes(o.id)} onChange={() => toggle(o.id)} /></td>
                <td>{o.id}</td>
                <td>{o.product?.title ?? 'Product #' + (o.product?.id ?? '')}</td>
                <td>{o.price}</td>
                <td>{o.quantity}</td>
                <td>{(o.price * o.quantity).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mb-3"><strong>Subtotal:</strong> {subtotal.toFixed(2)} Tk</div>

        <button className="btn btn-success" onClick={submit} disabled={selected.length === 0}>Create Invoice</button>
      </div>
    </Layout>
  );
}
