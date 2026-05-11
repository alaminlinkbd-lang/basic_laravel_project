import React from 'react';
import { usePage, Link, router } from '@inertiajs/react';

interface Customer {
  id: number;
  name: string;
  email: string;
}

export default function Index() {
  const { customers, flash } = usePage().props as {
    customers: Customer[];
    flash?: { success?: string };
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this customer?")) {
      router.delete(`/customers/${id}`);
    }
  };

  return (
    <div className="container mt-4">
      <h2>Customer List</h2>

      {flash?.success && (
        <div className="alert alert-success">{flash.success}</div>
      )}

      <table className="table table-bordered mt-3">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th width="150">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>
                <Link
                  href={`/customers/${customer.id}/edit`}
                  className="btn btn-sm btn-warning me-1"
                >
                  Edit
                </Link>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleDelete(customer.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
