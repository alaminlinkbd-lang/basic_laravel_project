import App_Admin from '@/components/App_Admin';
import { Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface Props {
    product?: any;
    categories: any[];
    isEdit?: boolean;
}

export default function ProductForm({ product, categories, isEdit = false }: Props) {
    const { data, setData, post, errors, processing } = useForm({
        _method: 'put',
        title: product?.title || '',
        description: product?.description || '',
        category_id: product?.category_id || '',
        price: product?.price || '',
        rating: product?.rating || '',
        img1: null,
        img2: null,
        img3: null,
        img4: null,
        file_upload_link: null,
        file_link_save: product?.file_link_save || '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (isEdit) {
            post(`/products/${product.id}`, { forceFormData: true });
        } else {
            post('/products', { forceFormData: true });
        }
    };

    return (
        <App_Admin title={isEdit ? 'Edit Product' : 'Create Product'}>
            <Link className="btn btn-primary" href={route('dashboard')}>
                Back
            </Link>

            <form onSubmit={handleSubmit} encType="multipart/form-data" className="mt-4 container">
                <div className="row">
                    {/* Title, Description, Price, Rating */}
                    {['title', 'description', 'price', 'rating'].map((field) => (
                        <div className="mb-3 col-md-6" key={field}>
                            <label className="form-label text-capitalize">{field}</label>
                            <input
                                type={field === 'price' || field === 'rating' ? 'number' : 'text'}
                                className={`form-control ${errors[field] ? 'is-invalid' : ''}`}
                                value={data[field]}
                                onChange={(e) => setData(field, e.target.value)}
                            />
                            {errors[field] && <div className="invalid-feedback">{errors[field]}</div>}
                        </div>
                    ))}

                    {/* Category */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Category</label>
                        <select
                            className={`form-select ${errors.category_id ? 'is-invalid' : ''}`}
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                        >
                            <option value="">Select</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        {errors.category_id && <div className="invalid-feedback">{errors.category_id}</div>}
                    </div>

                    {/* Images */}
                    {[1, 2, 3, 4].map((i) => {
                        const imgKey = `img${i}` as keyof typeof data;
                        const oldImgUrl = product?.[imgKey] ? `/storage/${product[imgKey]}` : null;

                        return (
                            <div className="mb-3 col-md-6" key={imgKey}>
                                <label className="form-label">Image {i}</label>
                                {oldImgUrl && (
                                    <div className="mb-2">
                                        <img src={oldImgUrl} alt={`Old Image ${i}`} className="img-thumbnail" style={{ maxHeight: 100 }} />
                                    </div>
                                )}
                                <input
                                    type="file"
                                    className={`form-control ${errors[imgKey] ? 'is-invalid' : ''}`}
                                    onChange={(e) => setData(imgKey, e.target.files?.[0] || null)}
                                />
                                {errors[imgKey] && <div className="invalid-feedback">{errors[imgKey]}</div>}
                            </div>
                        );
                    })}

                    {/* ✅ File Upload */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">File Upload</label>
                        {product?.file_upload_link && (
                            <div className="mb-2">
                                <a href={`/storage/${product.file_upload_link}`} target="_blank" className="btn btn-sm btn-outline-info">
                                    View Current File
                                </a>
                            </div>
                        )}
                        <input
                            type="file"
                            className={`form-control ${errors.file_upload_link ? 'is-invalid' : ''}`}
                            onChange={(e) => setData('file_upload_link', e.target.files?.[0] || null)}
                        />
                        {errors.file_upload_link && <div className="invalid-feedback">{errors.file_upload_link}</div>}
                    </div>

                    {/* ✅ File Link Save */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">External File Link</label>
                        <input
                            type="text"
                            className={`form-control ${errors.file_link_save ? 'is-invalid' : ''}`}
                            value={data.file_link_save}
                            onChange={(e) => setData('file_link_save', e.target.value)}
                        />
                        {errors.file_link_save && <div className="invalid-feedback">{errors.file_link_save}</div>}
                    </div>
                </div>

                <div className="text-end">
                    <button className="btn btn-success" disabled={processing}>
                        {isEdit ? 'Update' : 'Create'}
                    </button>
                </div>
            </form>
        </App_Admin>
    );
}
