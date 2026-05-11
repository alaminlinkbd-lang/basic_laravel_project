import Layout from '@/layouts/MainLayout';
import { Head, usePage } from '@inertiajs/react';
import React from 'react';

interface Product {
    id: number;
    title: string;
    im1: string;
}

interface InvoiceItem {
    id: number;
    quantity: number;
    price: string;
    subtotal: string;
    product: Product;
}

interface Customer {
    name: string;
    email: string;
}

interface Order {
    id: number;
    address: string;
    payment_method: string;
    bkash_number?: string;
    bkash_trx?: string;
    nagad_number?: string;
    nagad_trx?: string;
    customer: Customer;
}

interface Invoice {
    id: number;
    invoice_date: string;
    total: string;
    status: string;
    order: Order;
    items: InvoiceItem[];
}

const InvoicePage: React.FC = () => {
    const { invoice } = usePage<{ invoice: Invoice }>().props;
    

    return (
        <Layout>
            <Head title={`Invoice #${invoice.id}`} />
            <div className="py-5 margin_top_all_box container">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="order-box">
                            <h3 className="mb-4 text-center">Invoice #{invoice.id}</h3>

                            {/* Order Summary */}
                            <div className="order-summary mb-4">
                                <div className="row">
                                    <div className="col-md-4">
                                        <h5>Order ID:</h5>
                                        <p>#{invoice.order.id}</p>
                                    </div>
                                    <div className="col-md-4">
                                        <h5>Order Date:</h5>
                                        <p>{new Date(invoice.invoice_date).toLocaleDateString()}</p>
                                    </div>
                                    <div className="col-md-4">
                                        <h5>Status:</h5>
                                        <p>
                                            <span className={`badge ${invoice.status === 'Completed' ? 'bg-success' : 'bg-warning'}`}>
                                                {invoice.status}
                                            </span>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Info */}
                            <div className="mb-4">
                                <h5>Customer Information</h5>
                                <p>
                                    <strong>Name:</strong> {invoice.order.customer.name}
                                </p>
                                <p>
                                    <strong>Email:</strong> {invoice.order.customer.email}
                                </p>
                                <p>
                                    <strong>Address:</strong> {invoice.order.address}
                                </p>
                            </div>

                            {/* Product Table */}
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
                                        {invoice.items.map((item) => (
                                            <tr key={item.id}>
                                                <td>
                                                    <img
                                                        src={item.product.im1}
                                                        className="product-img"
                                                        alt={item.product.title}
                                                        style={{ width: '50px' }}
                                                    />
                                                </td>
                                                <td>{item.product.title}</td>
                                                <td>{item.price} Tk</td>
                                                <td>{item.quantity}</td>
                                                <td>{item.subtotal} Tk</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Payment Summary */}
                            <div className="mb-4">
                                <h5>Payment Summary</h5>
                                <ul className="list-group">
                                    <li className="list-group-item d-flex justify-content-between">
                                        Subtotal <span>{invoice.items.reduce((acc, item) => acc + parseFloat(item.subtotal), 0)} Tk</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between">
                                        Delivery Charge <span>50 Tk</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between fw-bold">
                                        Total <span>{parseFloat(invoice.total).toFixed(2)} Tk</span>
                                    </li>
                                    <li className="list-group-item d-flex justify-content-between">
                                        Payment Method <span>{invoice.order.payment_method}</span>
                                    </li>
                                    {invoice.order.bkash_trx && (
                                        <li className="list-group-item d-flex justify-content-between">
                                            Transaction ID <span>{invoice.order.bkash_trx}</span>
                                        </li>
                                    )}
                                </ul>
                            </div>

                            <div className="text-end">
                                <button className="btn btn-primary">Download Invoice</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default InvoicePage;
