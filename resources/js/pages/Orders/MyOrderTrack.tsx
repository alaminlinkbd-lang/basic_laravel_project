import '@/../../public/css/state.css';
import Layout from '@/layouts/MainLayout';
import { Head, Link } from '@inertiajs/react';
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
    invoice: Invoice[];
}

const OrderTracking: React.FC<PageProps> = ({ category, carts, isLogin, customer, invoice }) => {
    const [img1, setImg1] = useState('/icon/add_1_img_black.svg');
    const [img2, setImg2] = useState('/icon/add_2_img_black.svg');
    const [img3, setImg3] = useState('/icon/add_3_img_black.svg');
    const [img4, setImg4] = useState('/icon/add_4_img_black.svg');
    const [download, setDownload] = useState(false);

    useEffect(() => {
        if (invoice.status?.toLowerCase() === 'order placed') {
            setImg1('/icon/add_1_img.svg');
        } else if (invoice.status?.toLowerCase() === 'processing') {
            setImg1('/icon/add_1_img.svg');
            setImg2('/icon/add_2_img.svg');
        } else if (invoice.status?.toLowerCase() === 'delivery') {
            setImg1('/icon/add_1_img.svg');
            setImg2('/icon/add_2_img.svg');
            setImg3('/icon/add_3_img.svg');
        } else if (invoice.status?.toLowerCase() === 'complete') {
            setImg1('/icon/add_1_img.svg');
            setImg2('/icon/add_2_img.svg');
            setImg3('/icon/add_3_img.svg');
            setImg4('/icon/add_4_img.svg');
            setDownload(true);
        }
    }, [invoice.status]);

    return (
        <>
            <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
                <Head title="My Orders / Tracking" />
                <div className="margin_top container">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="conatiner_state_box">
                                <div className="state_dev_box">
                                    <p className="hedingbox_state_box">My Orders / Tracking</p>

                                    {/* Order Info */}
                                    <div className="state_order_box">
                                        <p className="heading_id_state_order">
                                            Order ID:
                                            {`INV${invoice.id.toString().padStart(6, '0')}`}
                                        </p>
                                        <div className="d-flex justify-content-between align-items-center p-3 estimatebox mb-5">
                                            <div className="state_item_box">
                                                <p>
                                                    Payment:
                                                    <br />{' '}
                                                    {invoice.order.payment_method === 'cod'
                                                        ? 'Cash On Delivary'
                                                        : invoice.order.payment_method.charAt(0).toUpperCase() +
                                                          invoice.order.payment_method.slice(1)}
                                                </p>
                                            </div>
                                            <div className="state_item_box">
                                                <p>
                                                    Shipping By :
                                                    <br />
                                                    {invoice.order.customer.name.charAt(0).toUpperCase() +
                                                        invoice.order.payment_method.slice(1)} /{' '}
                                                    {invoice.order.bkash_number
                                                        ? invoice.order.bkash_number
                                                        : invoice.order.nagad_number
                                                          ? invoice.order.nagad_number
                                                          : 'Cash On Delivary'}
                                                </p>
                                            </div>
                                            <div className="state_item_box">
                                                <p>
                                                    State :
                                                    <br /> {invoice.status}
                                                </p>
                                            </div>
                                            <div className="state_item_box">
                                                <p>
                                                    Address :
                                                    <br /> {invoice.order.address}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Order State Icons */}
                                    <div className="img_icon_state_box d-flex justify-content-center align-items-center">
                                        <div className="box_icon_img_flat">
                                            <img className="state_img_add_1 imgstate" src={img1} alt="Order Placed" />
                                            <p>Order Placed</p>
                                        </div>
                                        <div className="box_icon_img_flat">
                                            <img className="state_img_add_2 imgstate" src={img2} alt="Processing" />
                                            <p>Processing</p>
                                        </div>
                                        <div className="box_icon_img_flat">
                                            <img className="state_img_add_3 imgstate" src={img3} alt="Delivery" />
                                            <p>Delivery</p>
                                        </div>
                                        <div className="box_icon_img_flat">
                                            <img className="state_img_add_4 imgstate" src={img4} alt="Completed" />
                                            <p>Completed</p>
                                        </div>
                                        :
                                    </div>
                                    {download === false ? (
                                        <div className="alert alert-success" role="alert">
                                            <h4 className="alert-heading">Payment Successful!</h4>
                                            <p>Please wait a few minutes while we process your order.</p>
                                            <p>Thank you for your order!</p>
                                            <hr />
                                            <p className="mb-0">You can now download your file by clicking the download button below.</p>
                                        </div>
                                    ) : (
                                        ''
                                    )}
                                    {/* Product List */}
                                    <div className="productlist">
                                        <div className="product-grid">
                                            {invoice.items && invoice.items.length > 0 ? (
                                                invoice.items.map((item) => (
                                                    <div className="product-card" key={item.id}>
                                                        {/* Product Image */}
                                                        <img
                                                            className="product_img_state"
                                                            src={`/storage/${item.product.img1}`} // ✅ no /public
                                                            alt={item.product.title}
                                                        />

                                                        {/* Product Info */}
                                                        <div className="product_d_state">
                                                            <p>{item.product.title}</p>
                                                            <p className="category_name_state">Category: {item.product.category_id}</p>
                                                            <h5>{item.product.price} Tk</h5>
                                                        </div>
                                                        {download ? (
                                                            <a
                                                                href={
                                                                    item.file_upload_link
                                                                        ? `/storage/${item.product.file_upload_link}`
                                                                        : `/storage/${item.product.file_link_save}`
                                                                }
                                                                download
                                                                className="btn btn-primary ms-2"
                                                            >
                                                                File Download
                                                            </a>
                                                        ) : null}
                                                    </div>
                                                ))
                                            ) : (
                                                <p>No items found.</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Back Button */}
                                    <div className="footer_button_state">
                                        <div className="backbutton">
                                            <Link href="/invoice">
                                                <button className="back_order_state">&lt; Back to products</button>
                                            </Link>
                                        </div>

                                        {invoice.status?.toLowerCase() === 'complete' ? (
                                            <div className="d-flex">
                                                <Link href={route('invoice.view', { id: invoice.id })}>
                                                    <button className="back_order_state">View Invoice</button>
                                                </Link>
                                                <Link href={route('invoice.download', invoice.id)}>
                                                    <button className="back_order_state">Download Invoice</button>
                                                </Link>
                                            </div>
                                        ) : (
                                            ''
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </Layout>
        </>
    );
};

export default OrderTracking;
