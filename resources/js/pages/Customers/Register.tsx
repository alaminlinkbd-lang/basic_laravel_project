import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import Layout from '@/layouts/MainLayout';

interface Cart {
  customer_id: number;
  product_id: number;
  quantity: number;
}
interface isLogin{
  isLogin:boolean;
}


interface Category {
  name: string;
}

interface Customer {
    name: string;
    email: string;
}

interface Invoice {
  carts:Cart[];
  isLogin:isLogin;
  customer:Customer;
  category:Category;
}
export default function Register() {
  const { invoices,carts, isLogin, customer ,category } = usePage<{ invoices: Invoice[] }>().props;
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    email: '',
    password: '',
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/customer/register');
  };

  return (
    <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
    <div className="container" style={{ maxWidth: 400, marginTop:"150px" }}>
      <h2 className="mb-4">Registration</h2>
{Object.keys(errors).length > 0 && (
  <div className="bg-red-100 text-red-600 p-2 rounded">
    {Object.values(errors).map((error, i) => (
      <div key={i}>{error}</div>
    ))}
  </div>
)}
      <form onSubmit={submit}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input
            id="name"
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            value={data.name}
            onChange={e => setData('name', e.target.value)}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input
            id="email"
            type="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            value={data.email}
            onChange={e => setData('email', e.target.value)}
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            id="password"
            type="password"
            className={`form-control ${errors.password ? 'is-invalid' : ''}`}
            value={data.password}
            onChange={e => setData('password', e.target.value)}
          />
          {errors.password && <div className="invalid-feedback">{errors.password}</div>}
        </div>

        <button type="submit" className="btn btn-success" disabled={processing}>
          {processing ? 'Registering...' : 'Register'}
        </button>
      </form>
    </div>
    </Layout>
  );
}
