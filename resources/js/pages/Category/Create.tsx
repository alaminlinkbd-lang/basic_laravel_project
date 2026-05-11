import React from 'react';
import { Link, useForm } from '@inertiajs/react';
import App_Admin from '@/components/App_Admin';

const Create = () => {
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    photo: null as File | null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post('/categories');
  };

  return (
    <App_Admin title='Create Category'>
    <div className="container mt-5 ">
      <h2 className="mb-4">Create Category</h2>
       <Link className="btn btn-primary" href={route('dashboard')}>Back</Link>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            value={data.name}
            onChange={(e) => setData('name', e.target.value)}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label">Photo</label>
          <input
            type="file"
            className={`form-control ${errors.photo ? 'is-invalid' : ''}`}
            onChange={(e) => setData('photo', e.target.files?.[0] || null)}
          />
          {errors.photo && <div className="invalid-feedback">{errors.photo}</div>}
        </div>

        <button type="submit" className="btn btn-success mb-4" disabled={processing}>
          {processing ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
    </App_Admin>
  );
};

export default Create;
