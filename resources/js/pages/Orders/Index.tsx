import React from "react";
import { Link, usePage } from "@inertiajs/react";

interface Order {
  id: number;
  customer_id: number;
  address: string;
  product_name: string;
  quantity: number;
  price: number | string;
  status: string;
  date: string;
  customer?: {
    name: string;
    email: string;
  };
}

interface PageProps {
  orders: Order[];
}

export default function OrdersIndex() {
  const { orders } = usePage<PageProps>().props;

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "warning";
      case "paid":
        return "success";
      case "cancelled":
        return "danger";
      default:
        return "secondary";
    }
  };

  // Safe formatter for prices, handles strings or invalid values gracefully
  const formatPrice = (value: number | string) => {
    const num = Number(value);
    return isNaN(num) ? "0.00" : num.toFixed(2);
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Orders List</h2>
        
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover table-striped align-middle">
          <thead className="table-dark">
            <tr>
              <th>#</th>
              <th>Customer</th>
              <th>Address</th>
              <th>Product Name</th>
              <th>Quantity</th>
              <th>Price</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order, index) => (
                <tr key={order.id}>
                  <td>{index + 1}</td>
                  <td>{order.customer?.name || "Guest"}</td>
                  <td>{order.address}</td>
                  <td>{order.product_name}</td>
                  <td>{order.quantity}</td>
                  <td>${formatPrice(order.price)}</td>
                  <td>${formatPrice(Number(order.quantity) * Number(order.price))}</td>
                  <td>
                    <span
                      className={`badge bg-${getStatusBadge(order.status)}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>{order.date}</td>
                  <td>
                    <div className="btn-group">
                     
                                            <Link
                        href={`/orders/${order.id}`}
                        method="delete"
                        as="button"
                        className="btn btn-sm btn-danger"
                        onClick={(e) => {
                            if (!confirm("Are you sure you want to delete?")) {
                            e.preventDefault();
                            }
                        }}
                        >
                        Delete
                        </Link>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} className="text-center">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
