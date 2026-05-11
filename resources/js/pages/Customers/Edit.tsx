import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';

interface CustomerProps {
  customer: {
    id: number;
    name: string;
    email: string;
  };
}

export default function Edit({ customer }: CustomerProps) {
  const { data, setData, put, errors } = useForm({
    name: customer.name,
    email: customer.email,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    put(`/customers/${customer.id}`);
  };

  return (
    <div className="container mt-4">
      <h2>Edit Customer</h2>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label>Name</label>
          <input
            className="form-control"
            value={data.name}
            onChange={(e) => setData('name', e.target.value)}
          />
          {errors.name && <div className="text-danger">{errors.name}</div>}
        </div>
        <div className="mb-3">
          <label>Email</label>
          <input
            className="form-control"
            type="email"
            value={data.email}
            onChange={(e) => setData('email', e.target.value)}
          />
          {errors.email && <div className="text-danger">{errors.email}</div>}
        </div>
        <button className="btn btn-primary">Update</button>
      </form>
    </div>
  );
}
