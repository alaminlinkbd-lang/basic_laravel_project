import Layout from '@/layouts/MainLayout';
import { Link, usePage } from '@inertiajs/react';
import React from 'react';

interface Cart {
  customer_id: number;
  product_id: number;
  quantity: number;
}
interface isLogin{
  isLogin:boolean;
}


interface Category {
  id:number;
  name: string;
}

interface Customer {
    name: string;
    email: string;
}

interface Order {
    id: number;
    customer: Customer;
}

interface Invoice {
    id: number;
    invoice_date: string;
    total: string;
    status: string;
    order: Order;
  carts:Cart[];
  isLogin:isLogin;
  customer:Customer;
  category:Category;
}

const InvoiceList: React.FC = () => {
    const { invoices,carts, isLogin, customer ,category } = usePage<{ invoices: Invoice[] }>().props;
      
    return (
        <>
        <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
            <div className="py-5 margin_top_all_box container">
                <h3 className="mb-4 text-center">All Invoices</h3>

                <table className="table-bordered table-striped table text-center">
                    <thead className="table-dark">
                        <tr>
                            <th>Invoice #</th>
                            <th>Customer</th>
                            <th>Date</th>
                            <th>Total</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoices && invoices.length > 0 ? (
                            invoices.map((invoice: any) => (
                                <tr key={invoice.invoice_id}>
                                    <td>{`INV${invoice.invoice_id.toString().padStart(6, '0')}`}</td>
                                    <td>{invoice.customer_name ?? '-'}</td>
                                    <td>{invoice.invoice_date ? new Date(invoice.invoice_date).toLocaleDateString() : '-'}</td>
                                    <td>{invoice.total ? Number(invoice.total).toLocaleString() + ' Tk' : '-'}</td>
                                    <td>
                                        <span
                                            className={`badge ${
                                                invoice.status?.toLowerCase() === 'completed'
                                                    ? 'bg-success'
                                                    : invoice.status?.toLowerCase() === 'pending'
                                                      ? 'bg-warning'
                                                      : 'bg-secondary'
                                            }`}
                                        >
                                            {invoice.status ?? '-'}
                                        </span>
                                    </td>
                                    <td>
                                        {invoice.invoice_id ? (
                                            <Link href={route('myorder.view', { id: invoice.invoice_id })} className="btn btn-primary btn-sm">
                                                View
                                            </Link>
                                        ) : (
                                            <span className="text-muted">N/A</span>
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={7} className="text-muted text-center">
                                    No invoices found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            </Layout>
        </>
    );
};

export default InvoiceList;
