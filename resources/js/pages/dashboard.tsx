import { Package, Boxes, CircleUserRound } from 'lucide-react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import "@/pages/desboard.css";
import { useEffect, useState } from 'react';

interface Invoice {
  invoice_id: number;
  order_id?: number;
  customer_name?: string;
  invoice_date?: string;
  total?: string;
  status?: string;
}

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  next_page:next_page;
}

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Dashboard', href: '/dashboard' },
];

interface PageProps {
  users: number;
  products: number;
  category: number;
  pagination: Pagination;
  invoices: Invoice[];
}

export default function Dashboard() {
  const { users, products, category, pagination, invoices } = usePage<PageProps>().props;

  const [editingRowId, setEditingRowId] = useState<number | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const { data, setData, post } = useForm({
    invoicebox_id: 0,
    status: "",
  });

  // Handle status change
  const handleChange = (newStatus: string, invoiceId: number) => {
    setData({ invoicebox_id: invoiceId, status: newStatus });
    setHasSubmitted(false);
  };

  // Auto-submit status changes
  useEffect(() => {
    if (data.invoicebox_id !== 0 && data.status !== "" && !hasSubmitted) {
      post("/invoices/update-status", {
        onSuccess: () => {
          setEditingRowId(null);
          setHasSubmitted(true);
        },
        onError: () => setHasSubmitted(true),
      });
    }
  }, [data, hasSubmitted, post]);

  // Render pagination with Inertia <Link>
  const renderPagination = () => {
    const pages: JSX.Element[] = [];
    const delta = 2;
    const total = pagination.last_page;
    const page = pagination.current_page;
    const next = pagination.next_page;

    for (let i = 1; i <= total; i++) {
      if (i === 1 || i === total || (i >= page - delta && i <= page + delta)) {
        pages.push(
          <Link
            key={i}
            href={`/dashboard?page=${i}`}
            preserveState
            preserveScroll
            className={`px-3 py-1 rounded ${
              i == pagination.current_page
                ? "text-danger fw-bold border border-danger bg-danger text-white"
                : "bg-light text-dark "
            }`}
          >
            {i}
          </Link>
        );
      } else if ((i === 2 && page - delta > 3) || (i === total - 1 && page + delta < total - 2)) {
        pages.push(<span key={`dots-${i}`} className="px-3 py-1">...</span>);
      }
    }

    return (
      <div className="flex justify-center mt-4 space-x-1">
        {/* Previous Button */}
        <Link
          href={`/dashboard?page=${page - 1}`}
          preserveState
          preserveScroll
          className={`px-3 py-1 rounded ${page <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-red-600 text-white"}`}
        >
          Previous
        </Link>

        {pages}

        {/* Next Button */}
        <Link
          href={`/dashboard?page=${next}`}
          preserveState
          preserveScroll
          className={`px-3 py-1 rounded ${page >= total ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-red-600 text-white"}`}
        >
          Next
        </Link>
      </div>
    );
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Dashboard" />

      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
        {/* Summary Cards */}
        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
          {/* Products */}
          <div className="relative aspect-video overflow-hidden rounded-xl" style={{ boxShadow: "rgba(255,112,112,0.3) 0px 1px 2px, rgba(255,112,112,0.5) 0px 1px 3px" }}>
            <Link href={route('products.index')}>
              <div className="d-flex align-items-center justify-content-left ms-1 btn" style={{ background: "#FF7070", borderRadius: "18px", padding: "0.5rem 0.8rem", color: "#fff", width: "fit-content" }}>
                <Package />
                <p className="ms-1" style={{ fontSize: '15px', marginRight: "15px" }}>Products</p>
              </div>
              <div className="products_total">
                <h1 style={{ color: "#FF7070" }}>{products}</h1>
              </div>
            </Link>
          </div>

          {/* Category */}
          <div className="relative aspect-video overflow-hidden rounded-xl" style={{ boxShadow: "rgba(255,112,112,0.3) 0px 1px 2px, rgba(255,112,112,0.5) 0px 1px 3px" }}>
            <Link href={route('categories.index')}>
              <div className="d-flex align-items-center justify-content-left ms-1" style={{ background: "#FF7070", borderRadius: "18px", padding: "0.5rem 0.8rem", color: "#fff", width: "fit-content" }}>
                <Boxes />
                <p className="ms-1" style={{ fontSize: '15px', marginRight: "15px" }}>Category</p>
              </div>
              <div className="products_total">
                <h1 style={{ color: "#FF7070" }}>{category}</h1>
              </div>
            </Link>
          </div>

          {/* Users */}
          <div className="relative aspect-video overflow-hidden rounded-xl" style={{ boxShadow: "rgba(255,112,112,0.3) 0px 1px 2px, rgba(255,112,112,0.5) 0px 1px 3px" }}>
            <Link href={route('user_box')}>
              <div className="d-flex align-items-center justify-content-left ms-1" style={{ background: "#FF7070", borderRadius: "18px", padding: "0.5rem 0.8rem", color: "#fff", width: "fit-content" }}>
                <CircleUserRound />
                <p className="ms-1" style={{ fontSize: '15px', marginRight: "15px" }}>User Admin</p>
              </div>
              <div className="products_total">
                <h1 style={{ color: "#FF7070" }}>{users}</h1>
              </div>
            </Link>
          </div>
        </div>

        {/* Orders Table */}
        <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
          <div className="container py-5">
            <h2 className="mb-4 text-center">Order List</h2>

            <div className="table-responsive">
              <table className="table-bordered table-striped table text-center">
                <thead className="table-dark">
                  <tr>
                    <th>Invoice #</th>
                    <th>Order #</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.length > 0 ? invoices.map(inv => (
                    <tr key={inv.invoice_id}>
                      <td>{inv.invoice_id}</td>
                      <td>{inv.order_id ?? '-'}</td>
                      <td>{inv.customer_name ?? '-'}</td>
                      <td>{inv.invoice_date ? new Date(inv.invoice_date).toLocaleDateString() : '-'}</td>
                      <td>{inv.total ? Number(inv.total).toLocaleString() + ' Tk' : '-'}</td>
                      <td onClick={() => setEditingRowId(inv.invoice_id)} style={{ cursor: "pointer", width: "200px" }}>
                        {editingRowId === inv.invoice_id ? (
                          <select
                            value={inv.status}
                            onChange={(e) => handleChange(e.target.value, inv.invoice_id)}
                            onBlur={() => setEditingRowId(null)}
                            className="form-select form-select-sm"
                          >
                            <option value={inv.status}>{inv.status}</option>
                            <option value="Processing">Processing</option>
                            <option value="Delivery">Delivery</option>
                            <option value="Cancel">Cancel</option>
                            <option value="Complete">Complete</option>
                          </select>
                        ) : (
                          <span className={`badge ${
                            inv.status?.toLowerCase() === "complete" ? "bg-success" :
                            inv.status?.toLowerCase() === "processing" ? "bg-primary" :
                            inv.status?.toLowerCase() === "delivery" ? "bg-info text-dark" :
                            inv.status?.toLowerCase() === "cancel" ? "bg-danger" :
                            inv.status?.toLowerCase() === "place_order" ? "bg-warning text-dark" :
                            "bg-secondary"
                          }`}>
                            {inv.status ?? "Unpaid"}
                          </span>
                        )}
                      </td>
                      <td>
                        {inv.invoice_id ? (
                          <Link href={route('invoice.view', { id: inv.invoice_id })} className="btn btn-primary btn-sm">
                            View
                          </Link>
                        ) : (
                          <span className="text-muted">N/A</span>
                        )}
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={7} className="text-muted text-center">No invoices found</td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* Pagination */}
              {pagination.last_page > 1 && renderPagination()}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
