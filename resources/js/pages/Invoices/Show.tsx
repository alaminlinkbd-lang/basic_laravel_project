import Layout from '@/layouts/MainLayout';
import { usePage } from '@inertiajs/react';
import React, { useEffect, useState } from 'react';

interface Product {
    id: number;
    title: string;
    img1?: string;
}

interface Item {
    id: number;
    product_id: number;
    product?: Product;
    quantity: number;
    price: number;
    subtotal: number;
}

interface Customer {
    name: string;
    email: string;
    phone?: string;
    address?: string;
}

interface Order {
    customer?: Customer;
    payment_method?: string;
    bkash_number?: string;
    nagad_number?: string;
    address?: string;
    bkash_trx?: string;
    nagad_trx?: string;
}

interface Invoice {
    id: number;
    invoice_number: string;
    invoice_date: string;
    status: string;
    total_amount: number;
    payment_method?: string;
    transaction_id?: string;
    note?: string;
    order?: Order;
    items?: Item[];
}

interface Cart {
    customer_id: number;
    product_id: number;
    quantity: number;
}
interface isLogin {
    isLogin: boolean;
}

interface Category {
    id: number;
    name: string;
}
interface PageProps {
    carts: Cart[];
    isLogin: isLogin;
    customer: Customer;
    category: Category;
}

const InvoiceShow: React.FC<PageProps> = ({ carts, isLogin, customer, category }) => {
    const { invoice: initialInvoice }: { invoice: Invoice } = usePage().props;
    const appName = usePage().props.appName ?? 'App';

    const [invoice, setInvoice] = useState<Invoice>(initialInvoice);
    const [subtotal, setSubtotal] = useState(0);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        // Parse and validate the invoice data
        const items =
            initialInvoice.items?.map((item) => ({
                ...item,
                price: Number(item.price) || 0,
                quantity: Number(item.quantity) || 0,
                subtotal: Number(item.subtotal) || (Number(item.price) || 0) * (Number(item.quantity) || 0),
            })) || [];

        // Calculate subtotal
        const calculatedSubtotal = items.reduce((sum, item) => sum + item.subtotal, 0);

        // Calculate total - use invoice.total_amount if valid, otherwise use calculated subtotal
        const calculatedTotal = Number(initialInvoice.total_amount) || calculatedSubtotal;

        setSubtotal(calculatedSubtotal);
        setTotal(calculatedTotal);
        setInvoice({
            ...initialInvoice,
            items,
            total_amount: calculatedTotal,
        });
    }, [initialInvoice]);

    // Format currency with proper error handling
    const formatCurrency = (value: number) => {
        return isNaN(value)
            ? '0.00'
            : value.toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
              });
    };

    return (
        <Layout carts={carts} isLogin={isLogin} customer={customer.customer} category={category}>
            <div className="py-5 margin_top_all_box container">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="order-box">
                            <h3 className="mb-4 text-center">Order Details</h3>

                            {/* Order Summary */}
                            <div className="order-summary mb-4">
                                <div className="row">
                                    <div className="col-md-4">
                                        <h5>Invoice Number:</h5>
                                        <p>{`INV${invoice.id.toString().padStart(6, '0')}`}</p>
                                    </div>
                                    <div className="col-md-4">
                                        <h5>Invoice Date:</h5>
                                        <p>{invoice.invoice_date ? new Date(invoice.invoice_date).toLocaleDateString() : '-'}</p>
                                    </div>
                                    <div className="col-md-4">
                                        <h5>Status:</h5>
                                        <p>
                                            <span
                                                className={`badge ${invoice.status?.toLowerCase() === 'paid' ? 'bg-success' : 'bg-warning text-dark'}`}
                                                style={{ fontSize: '20px' }}
                                            >
                                                {invoice.status?.charAt(0).toUpperCase() + invoice.status?.slice(1)}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Info */}
                            <div className="mb-4">
                                <h5>Customer Information</h5>
                                <p>
                                    <strong>Name:</strong> {invoice.order?.customer?.name ?? '-'}
                                </p>
                                <p>
                                    <strong>Email:</strong> {invoice.order?.customer?.email ?? '-'}
                                </p>
                                {(invoice.order?.bkash_number || invoice.order?.nagad_number) && (
                                    <p>
                                        <strong>Phone:</strong> {invoice.order.bkash_number || invoice.order.nagad_number}
                                    </p>
                                )}
                                {invoice.order?.address && (
                                    <p>
                                        <strong>Address:</strong> {invoice.order.address}
                                    </p>
                                )}
                            </div>

                            {/* Products Table */}
                            <div className="mb-4">
                                <h5>Products Ordered</h5>
                                <table className="table-bordered table-striped table text-center">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>Photo</th>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th>Qty</th>
                                            <th>Subtotal</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {invoice.items && invoice.items.length > 0 ? (
                                            invoice.items.map((item) => (
                                                <tr key={item.id}>
                                                    <td>
                                                        {item.product?.img1 ? (
                                                            <img
                                                                src={`/storage/${item.product.img1}`}
                                                                alt={item.product?.title ?? 'Product'}
                                                                style={{ width: 60, height: 60 }}
                                                            />
                                                        ) : (
                                                            '—'
                                                        )}
                                                    </td>
                                                    <td>{item.product?.title ?? `Product #${item.product_id}`}</td>
                                                    <td>{formatCurrency(item.price)} Tk</td>
                                                    <td>{item.quantity}</td>
                                                    <td>{formatCurrency(item.subtotal)} Tk</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={5} className="text-center">
                                                    No items
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            {/* Payment Summary */}
                            <div className="mb-4">
                                <h5>Payment Summary</h5>
                                <ul className="list-group w-50">
                                    <li className="list-group-item d-flex justify-content-between">
                                        Subtotal <span>{formatCurrency(subtotal)} Tk</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between fw-bold">
                                        Total <span>{formatCurrency(total)} Tk</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between">
                                        Payment Method{' '}
                                        <span>{invoice.order.payment_method === 'cod' ? 'Cash On Delivary' : invoice.order.payment_method}</span>
                                    </li>
                                    {invoice.order?.bkash_trx || invoice.order?.nagad_trx ? (
                                        <li className="list-group-item d-flex justify-content-between">
                                            <span>Transaction ID:</span>
                                            <span>{invoice.order.bkash_trx || invoice.order.nagad_trx}</span>
                                        </li>
                                    ) : null}
                                </ul>
                            </div>

                            {/* Order Note */}
                            <div className="mb-3">
                                <h5>Order Note</h5>
                                <p>{invoice.note ?? 'No notes'}</p>
                            </div>

                            {/* Download Button */}
                            <div className="text-end">
                                <a className="btn btn-primary" href={route('invoice.download', invoice.id)}>
                                    Download Invoice
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default InvoiceShow;
