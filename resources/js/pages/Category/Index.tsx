import React from 'react';
import { Link, usePage, router, Head } from '@inertiajs/react';
import App_Admin from '@/components/App_Admin';

interface Category {
  id: number;
  name: string;
  photo?: string;
}

const Index = () => {
  const { categories }: any = usePage().props;

  const handleDelete = (id: number) => {
    if (confirm('Are you sure?')) {
      router.delete(`/categories/${id}`);
    }
  };
 

  return (
     <App_Admin title='Category Box'>
    <div className="container mt-4">
       <Link className="btn btn-primary" href={route('dashboard')}>Back</Link>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h4">Categories</h1>
        <Link href="/categories/create" className="btn btn-primary">
          + Create Category
        </Link>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-light">
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Photo</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat: Category) => (
              <tr key={cat.id}>
                <td>{cat.id}</td>
                <td>{cat.name}</td>
                <td>
                  {cat.photo ? (
                    <img
                      src={`/storage/${cat.photo}`}
                      alt={cat.name}
                      className="img-thumbnail"
                      style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                    />
                  ) : (
                    'No Image'
                  )}
                </td>
                <td>
                  <Link href={`/categories/${cat.id}/edit`} className="btn btn-sm btn-warning me-2">
                    Edit
                  </Link>
                  <button onClick={() => handleDelete(cat.id)} className="btn btn-sm btn-danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {categories.length === 0 && (
              <tr>
                <td colSpan={4} className="text-center text-muted">No categories found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
    </App_Admin>
  );
};

export default Index;
