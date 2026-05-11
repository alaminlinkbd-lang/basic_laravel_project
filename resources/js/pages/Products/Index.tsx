import React from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { PageProps } from '@/types';
import App_Admin from '@/components/App_Admin';

const Index = () => {
  const { products } = usePage<PageProps>().props;
 const handleDelete = (id: number) => {
    if (confirm('Are you sure?')) {
      router.delete(`/products/${id}`);
    }
  };
  return (
    <App_Admin title='Product Box'>
    <div className="container">
     <div className="row">
      
             <div className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
         <Link className="btn btn-primary" href={route('dashboard')}>Back</Link>
        <h2>Product List</h2>
        <Link href="/products/create" className="btn btn-primary">Create Product</Link>
      </div>
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Price</th>
            <th>Rating</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product: any) => (
            <tr key={product.id}>
              <td>{product.title}</td>
              <td>{product.category?.name}</td>
              <td>{product.price}</td>
              <td>{product.rating}</td>
              <td>
                <Link href={`/products/${product.id}/edit`} className="btn btn-sm btn-warning me-2">Edit</Link>
                <form onClick={() => handleDelete(product.id)} className="d-inline">
                  <button className="btn btn-sm btn-danger">Delete</button>
                </form>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
             </div>
        </div>
    </div>
    </App_Admin>
  );
};

export default Index;
