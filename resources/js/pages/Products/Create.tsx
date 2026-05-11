import App_Admin from '@/components/App_Admin';
import { Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

interface Props {
    product?: any;
    categories: any[];
    isEdit?: boolean;
}

export default function ProductForm({ product, categories, isEdit = false }: Props) {
    const { data, setData, post, put, errors, processing } = useForm({
        title: product?.title || '',
        description: product?.description || '',
        category_id: product?.category_id || '',
        price: product?.price || '',
        rating: product?.rating || '',
        img1: null as File | null,
        img2: null as File | null,
        img3: null as File | null,
        img4: null as File | null,
        file_upload_link: null as File | null,
        file_link_save: product?.file_link_save || '',
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        const formData = new FormData();

        // Append all text fields
        formData.append('title', data.title);
        formData.append('description', data.description);
        formData.append('category_id', data.category_id);
        formData.append('price', data.price);
        formData.append('rating', data.rating);
        formData.append('file_link_save', data.file_link_save);

        // Append files only if they exist
        if (data.img1 instanceof File) formData.append('img1', data.img1);
        if (data.img2 instanceof File) formData.append('img2', data.img2);
        if (data.img3 instanceof File) formData.append('img3', data.img3);
        if (data.img4 instanceof File) formData.append('img4', data.img4);
        if (data.file_upload_link instanceof File) formData.append('file_upload_link', data.file_upload_link);

        // For edit, we need to use _method PUT for Laravel
        if (isEdit) {
            formData.append('_method', 'PUT');
            post(`/products/${product.id}`, {
                data: formData,
                forceFormData: true,
            });
        } else {
            post('/products', {
                data: formData,
                forceFormData: true,
            });
        }
    };

    const handleFileChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setData(field, file);
    };

    const handleInputChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setData(field, e.target.value);
    };

    return (
        <App_Admin title={isEdit ? 'Edit Product' : 'Create Product'}>
            <Link className="btn btn-primary" href={route('dashboard')}>
                Back
            </Link>
            <form onSubmit={handleSubmit} encType="multipart/form-data" className="mt-4 container">
                <div className="row">
                    {/* Title */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Title</label>
                        <input type="text" className="form-control" value={data.title} onChange={handleInputChange('title')} />
                        {errors.title && <div className="text-danger small">{errors.title}</div>}
                    </div>

                    {/* Description */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Description</label>
                        <textarea className="form-control" value={data.description} onChange={handleInputChange('description')} rows={3} />
                        {errors.description && <div className="text-danger small">{errors.description}</div>}
                    </div>

                    {/* Price */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Price</label>
                        <input type="number" step="0.01" className="form-control" value={data.price} onChange={handleInputChange('price')} />
                        {errors.price && <div className="text-danger small">{errors.price}</div>}
                    </div>

                    {/* Rating */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Rating</label>
                        <input
                            type="number"
                            step="0.1"
                            min="0"
                            max="5"
                            className="form-control"
                            value={data.rating}
                            onChange={handleInputChange('rating')}
                        />
                        {errors.rating && <div className="text-danger small">{errors.rating}</div>}
                    </div>

                    {/* Category Dropdown */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">Category</label>
                        <select className="form-select" value={data.category_id} onChange={handleInputChange('category_id')}>
                            <option value="">Select Category</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                        {errors.category_id && <div className="text-danger small">{errors.category_id}</div>}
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
                                        <div className="form-text">Current image</div>
                                    </div>
                                )}
                                <input type="file" className="form-control" onChange={handleFileChange(imgKey)} accept="image/*" />
                                {errors[imgKey] && <div className="text-danger small">{errors[imgKey]}</div>}
                            </div>
                        );
                    })}

                    {/* File Upload Link */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">File Upload</label>
                        {product?.file_upload_link && (
                            <div className="mb-2">
                                <span className="badge bg-info">Current file: {product.file_upload_link}</span>
                            </div>
                        )}
                        <input type="file" className="form-control" onChange={handleFileChange('file_upload_link')} />
                        {errors.file_upload_link && <div className="text-danger small">{errors.file_upload_link}</div>}
                    </div>

                    {/* File Link Save */}
                    <div className="mb-3 col-md-6">
                        <label className="form-label">File Link (External URL)</label>
                        <input
                            type="text"
                            className="form-control"
                            value={data.file_link_save}
                            onChange={handleInputChange('file_link_save')}
                            placeholder="https://example.com/file.pdf"
                        />
                        {errors.file_link_save && <div className="text-danger small">{errors.file_link_save}</div>}
                    </div>
                </div>

                <div className="text-end">
                    <button type="submit" className="btn btn-success" disabled={processing}>
                        {processing ? 'Processing...' : isEdit ? 'Update' : 'Create'}
                    </button>
                </div>
            </form>
        </App_Admin>
    );
}
