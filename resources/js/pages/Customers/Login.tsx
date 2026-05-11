import React from 'react';
import { Link, useForm, usePage } from '@inertiajs/react';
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
export default function Login() {
    const { invoices,carts, isLogin, customer ,category } = usePage<{ invoices: Invoice[] }>().props;
  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/customer/login');
  };

  return (
    <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
    <div className="container" style={{ maxWidth: 400, marginTop:"150px" }}>

      <h2 className="mb-4">Login</h2>
{errors.error && (
  <div
    style={{
      backgroundColor: "red",
      color: "#fff",
      padding: "12px",
      borderRadius: "6px",
      marginBottom: "16px",
    }}
  >
    {errors.error}
  </div>
)}
      <form onSubmit={submit}>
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

        <button type="submit" className="btn btn-primary" disabled={processing}>
          {processing ? 'Logging in...' : 'Login'}
        </button>
      </form>
      <Link className='btn btn-primary mt-3 ms-auto' href="/customer/register">Register</Link>
    </div>
    </Layout>
  );
}
