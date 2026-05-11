import AddToCartButton from '@/components/AddToCartButton';
import AppBuy from '@/components/AppBuyNow';
import Layout from '@/layouts/MainLayout';
import { Head, Link, usePage } from '@inertiajs/react';
import React, { useEffect, useRef, useState } from 'react';

interface Product {
    id: number;
    title: string;
    description: string;
    category_id: number;
    price: number;
    rating: number;
    user_id: number;
    img1?: string | null;
    img2?: string | null;
    img3?: string | null;
    img4?: string | null;
    user?: {
        id: number;
        name: string;
        email?: string;
    };
}

interface Customer {
    customer: string;
}
interface Cart {
    customer_id: number;
    product_id: number;
    quantity: number;
}
interface isLogin {
    isLogin: boolean;
}
interface Download {
    download: number;
}

interface Category {
    id: number;
    name: string;
}

interface PageProps {
    product: Product;
    appName?: string;
    carts: Cart[];
    isLogin: isLogin;
    customer: Customer;
    category: Category;
    download: Download;
}

const HomePage: React.FC = () => {
    const { props } = usePage<PageProps>();
    const { product, appName, carts, isLogin, customer = 'App', category, download } = props;

    const cartBtnRef = useRef<HTMLButtonElement | null>(null);

    const thumbnails = [product.img1, product.img2, product.img3, product.img4].filter(Boolean).map((img) => `/storage/${img}`);

    const [currentImage, setCurrentImage] = useState(thumbnails[0] || '/img/default.jpg');
    const [isMobile, setIsMobile] = useState(false);
    const imageRef = useRef<HTMLImageElement>(null);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isMobile || !imageRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        imageRef.current.style.transformOrigin = `${x}% ${y}%`;
        imageRef.current.style.transform = 'scale(1.6)';
    };

    const resetZoom = () => {
        if (imageRef.current) {
            imageRef.current.style.transform = 'scale(1)';
        }
    };
    const fileUrl = product.file_upload_link ? `/storage/${product.file_upload_link}` : `${product.file_link_save}`;
    return (
        <Layout carts={carts} isLogin={isLogin} customer={customer} category={category}>
            <Head title={`Product Page | ${appName}`} />
            <div className="container">
                <div className="row">
                    <div className="margin_top_all_box container">
                        <div className="row">
                            <div className="col-md-6">
                                <h1 className="product_heading">{product.title}</h1>
                            </div>
                            <div className="col-md-6">
                                <div className="back_menu_view">
                                    <div className="home_back">
                                        <Link href="/">
                                            <i className="fa fa-home homebox" aria-hidden="true"></i>Home
                                        </Link>
                                    </div>
                                    <i className="fa-solid fa-chevron-right"></i>
                                    <Link href="#">Category</Link>
                                    <i className="fa-solid fa-chevron-right"></i>
                                    <p>{product.title}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-8">
                        <div className="py-4 container">
                            {/* Main Zoom Image */}
                            <div
                                onMouseMove={handleMouseMove}
                                onMouseLeave={resetZoom}
                                style={{
                                    width: '100%',
                                    height: isMobile ? '90vh' : '500px',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    borderRadius: '12px',
                                }}
                            >
                                <img
                                    ref={imageRef}
                                    src={currentImage}
                                    alt="Main"
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.3s ease',
                                    }}
                                />
                            </div>

                            {/* Thumbnails */}
                            <div className="d-flex gap-3 mt-4 flex-wrap">
                                {thumbnails.map((thumb, index) => (
                                    <img
                                        key={index}
                                        src={thumb}
                                        alt={`Thumb ${index}`}
                                        onClick={() => setCurrentImage(thumb)}
                                        style={{
                                            width: '70px',
                                            height: '70px',
                                            objectFit: 'cover',
                                            cursor: 'pointer',
                                            border: currentImage === thumb ? '2px solid black' : '1px solid #ccc',
                                            borderRadius: '6px',
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mt-lg-3">
                        <div className="product_simple_heading">
                            <h1>{product.title}</h1>
                        </div>
                        <div className="titlebox">
                            <p>{product.description}</p>
                        </div>
                        <div className="money_box">
                            <h1>{product.price} Tk</h1>
                        </div>
                        <div className="button_buy_box mt-3 d-flex">
                            <AppBuy productId={product.id}>
                                {isLogin ? (
                                    download === 1 ? (
                                        <Link href={fileUrl} className="btn btn-primary me-1" style={{ marginBottom: '10px', marginTop: '10px' }}>
                                            Download Now
                                        </Link>
                                    ) : (
                                        <Link href="/cart" className="btn btn-primary me-1" style={{ marginBottom: '10px', marginTop: '10px' }}>
                                            <i className="fa fa-shopping-bag me-2" aria-hidden="true"></i>
                                            Buy Now
                                        </Link>
                                    )
                                ) : (
                                    <Link
                                        href="/customer/login2"
                                        className="btn btn-primary me-1"
                                        style={{ marginBottom: '10px', marginTop: '10px' }}
                                    >
                                        <i className="fa fa-shopping-bag me-2" aria-hidden="true"></i>
                                        Buy Now
                                    </Link>
                                )}
                            </AppBuy>

                            <div>
                                {/* cart button */}
                                <button
                                    ref={cartBtnRef}
                                    className="btn btn-primary"
                                    style={{
                                        position: 'fixed',
                                        top: '14px',
                                        right: '150px',
                                        opacity: '0',
                                    }}
                                ></button>

                                {/* product button */}
                                <AddToCartButton productId={product.id} cartBtnRef={cartBtnRef}>
                                    <button className="btn btn-primary addcartbox2">
                                        <i className="fa fa-cart-plus me-2" aria-hidden="true"></i> Add to Cart
                                    </button>
                                </AddToCartButton>
                            </div>
                        </div>

                        <div className="create_user_box">
                            <div className="user_img_and_box">
                                <i className="fa fa-user-circle me-2" aria-hidden="true"></i>
                                <div className="user_by_box">
                                    <p>Create By:</p>
                                    <p>{product.user?.name ?? 'Unknown User'}</p>
                                </div>
                            </div>
                        </div>
                        <div className="create_box_list">
                            <div className="creat_box">
                                <p>Create Date :</p>
                                <p>{new Date(product.created_at).toISOString().split('T')[0]}</p>
                            </div>
                            <hr className="break_hr" />
                            <div className="creat_box">
                                <p>Updated Date :</p>
                                <p>{new Date(product.updated_at).toISOString().split('T')[0]}</p>
                            </div>
                            <hr className="break_hr" />
                            <div className="creat_box">
                                <p>Rating :</p>
                                <p>
                                    {[...Array(Math.round(product.rating))].map((_, i) => (
                                        <i key={i} className="fa fa-star" aria-hidden="true"></i>
                                    ))}
                                </p>
                            </div>
                            <hr className="break_hr" />
                            <div className="creat_box">
                                <p>Total Download :</p>
                                <p>(65)</p>
                            </div>
                            <hr className="break_hr" />
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default HomePage;
