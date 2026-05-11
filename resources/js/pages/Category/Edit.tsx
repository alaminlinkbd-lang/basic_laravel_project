import React from 'react';
import { useForm, usePage } from '@inertiajs/react';
import App_Admin from '@/components/App_Admin';

const Edit = () => {
  const { category }: any = usePage().props;

  const { data, setData, post, processing, errors } = useForm({
    name: category.name,
    photo: null as File | null,
    _method: 'put',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(`/categories/${category.id}`);
  };

  return (
    <>
      <App_Admin title="Edit Category" >

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h2 className="mb-4 text-center">Edit Category</h2>
                
                <form onSubmit={handleSubmit}>
                  {/* Name Field */}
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

                  {/* Photo Field */}
                  <div className="mb-3">
                    <label className="form-label">Photo</label>
                    <input
                      type="file"
                      className={`form-control ${errors.photo ? 'is-invalid' : ''}`}
                      onChange={(e) => setData('photo', e.target.files?.[0] || null)}
                    />
                    {errors.photo && <div className="invalid-feedback">{errors.photo}</div>}

                    {category.photo && (
                      <img
                        src={`/storage/${category.photo}`}
                        alt={category.name}
                        className="img-thumbnail mt-2"
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={processing}
                    >
                      {processing ? 'Updating...' : 'Update'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      </App_Admin>
    </>
  );
};

export default Edit;
