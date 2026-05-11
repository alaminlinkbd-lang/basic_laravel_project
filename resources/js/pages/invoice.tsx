import React from "react";
import { Head, usePage } from '@inertiajs/react';
import Carousel from "@/components/App_Carosole";
import PolicyBoxes from "@/components/App_Polecy";
import ProductGrid from "@/components/App_Product";
import Heading from "@/components/App_Heading";
import Layout from "@/layouts/MainLayout";

const HomePage: React.FC = () => {
 const { props } = usePage();
  const appName = props.appName ?? 'App';
  return (
    <Layout>
      <Head title={`Home | ${appName}`} />
      <div className="container py-5 margin_top_all_box">
  <div className="row justify-content-center">
    <div className="col-lg-10">
      <div className="order-box">
        <h3 className="mb-4 text-center">Order Details</h3>

        {/* <!-- Order Summary --> */}
        <div className="order-summary mb-4">
          <div className="row">
            <div className="col-md-4">
              <h5>Order ID:</h5>
              <p>#ORD-20250715</p>
            </div>
            <div className="col-md-4">
              <h5>Order Date:</h5>
              <p>July 15, 2025</p>
            </div>
            <div className="col-md-4">
              <h5>Status:</h5>
              <p><span className="badge bg-success">Completed</span></p>
            </div>
          </div>
        </div>

        {/* <!-- Customer Info --> */}
        <div className="mb-4">
          <h5>Customer Information</h5>
          <p><strong>Name:</strong> Al Amin</p>
          <p><strong>Email:</strong> alaminlink0@gmail.com</p>
          <p><strong>Phone:</strong> 01636625800</p>
          <p><strong>Address:</strong> Azampur, Uttara Model Town, Dhaka 1230</p>
        </div>

        {/* <!-- Product Table --> */}
        <div className="mb-4">
          <h5>Products Ordered</h5>
          <table className="table table-bordered table-striped text-center">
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
              <tr>
                <td><img src="/img/item (4).jpg" className="product-img" alt="Product 1" /></td>
                <td>Lorem T-shirt</td>
                <td>200 Tk</td>
                <td>2</td>
                <td>400 Tk</td>
              </tr>
              <tr>
                <td><img src="/img/item (7).jpg" className="product-img" alt="Product 2" /></td>
                <td>Demo Shoes</td>
                <td>650 Tk</td>
                <td>1</td>
                <td>650 Tk</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* <!-- Total Breakdown --> */}
        <div className="mb-4">
          <h5>Payment Summary</h5>
          <ul className="list-group">
            <li className="list-group-item d-flex justify-content-between">
              Subtotal <span>1050 Tk</span>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              Delivery Charge <span>50 Tk</span>
            </li>
            <li className="list-group-item d-flex justify-content-between fw-bold">
              Total <span>1100 Tk</span>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              Payment Method <span>className=</span>
            </li>
            <li className="list-group-item d-flex justify-content-between">
              Transaction ID <span>#TRX12345678</span>
            </li>
          </ul>
        </div>

        {/* <!-- Optional Order Note --> */}
        <div className="mb-3">
          <h5>Order Note</h5>
          <p>Deliver before 5 PM. Please call when arriving.</p>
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

export default HomePage;
