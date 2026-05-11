// components/NavBar.tsx
import { Link, router, useForm, usePage } from "@inertiajs/react";
import { CircleUserRound, FileUser, ListOrdered, LogOut } from "lucide-react";
import React, { useEffect, useState } from "react";
interface Customer{
  customer:string;
}
interface Product {
  id: number;
  title: string;
  price: number;
  img1?: string | null;
}

interface CartItem {
  id?: number; // Cart DB ID (optional)
  quantity: number;
  product: Product | null;
}
interface Category {
  id:number;
  name: string;
}

interface NavBarProps {
  carts: CartItem[] | Record<string, CartItem>;
  isLogin: boolean;
  customer:Customer;
  category:Category;
}

const NavBar: React.FC<NavBarProps> = ({ carts = [], isLogin ,customer,category}) => {
const carttotal=(Object.keys(carts).length);
const [count, setCount] = useState(carttotal);
  
  
  const [animate, setAnimate] = useState(false);

    const handleAddToCart = () => {
    setCount(prev => prev + 1);

    // Trigger animation
    setAnimate(true);
    setTimeout(() => setAnimate(false), 300); // Reset after animation
  };
    
    const latestFive = category.slice(0, 5);
   
   
  // State
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [searchBoxVisible, setSearchBoxVisible] = useState(false);
  const [userBoxVisible, setUserBoxVisible] = useState(false);
  const [cartBoxVisible, setCartBoxVisible] = useState(false);
  const [hoveredResources, setHoveredResources] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  // Debug log to confirm rendering
  

  // Normalize carts into an array
  const cartArray: CartItem[] = Array.isArray(carts) ? carts : Object.values(carts || {});

  const totalQuantity = cartArray.reduce((sum, item) => sum + item.quantity, 0);
  useEffect(() => {
    setCount(totalQuantity); // update when carts changes
  }, [totalQuantity]);
  // Toggle functions
  const toggleSearchbox = () => setSearchBoxVisible(v => !v);
  const toggleUserBox = () => setUserBoxVisible(v => !v);
  const toggleCartBox = () => setCartBoxVisible(v => !v);

  // Handle scroll to hide/show navbar
let lastScrollTop = 0;
let scrollTimeout;

const handleScroll = () => {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  // Show nav on scroll up
  if (currentScroll < lastScrollTop) {
    setNavHidden(false);
  } else {
    setNavHidden(true);
  }

  // Update lastScrollTop
  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;

  // Clear the previous timeout
  clearTimeout(scrollTimeout);

  // Set a timeout to show nav after scrolling stops
  scrollTimeout = setTimeout(() => {
    setNavHidden(false);
  }, 150); // Adjust delay as needed
};

// Example: Add scroll listener
useEffect(() => {
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
  // Handle window resize for mobile detection
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle cart remove click
  const handleCartRemove = (id?: number) => {
    if (!id) return;
    if (isLogin) {
      // Remove from DB cart for logged in users
      router.delete(`/cart/remove/${id}`);
    } else {
      // Remove from session cart for guests (implement your logic here)
      router.delete(`/cart/removeremove/${id}`);
    }
  };

  // Props flash messages (from Inertia)
  const props = usePage().props as any;
  const flash = props.flash || {};

  // Dropdown position for cart, user, search (responsive)
  const dropdownPosition = isMobile
    ? { top: "20rem", right: "90px" }
    : { top: "4rem" };
    
    // Search Button

  const form = useForm({ search_form: '' });

  const handleSubmitbox = (e: React.FormEvent) => {
    e.preventDefault();

    const searchTerm = form.data.search_form.trim();
    if (!searchTerm) return;
    router.visit(`/search/${encodeURIComponent(searchTerm)}`);
  };
  
  return (
    <>
      <div className={`navHead fixed ${navHidden ? "hide" : ""}`} id="navHead">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <nav className="navbar navbar-expand-lg navbar-light">
                <div className="container-fluid">
                  <Link className="navbar-brand me-5" href="/">
                    <img
                      className="brandLogo"
                      src="/img/logo/Untitled-1.jpg"
                      alt="Brand Logo"
                    />
                  </Link>
                  <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent"
                    aria-controls="navbarSupportedContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                  >
                    <span className="navbar-toggler-icon"></span>
                  </button>
                  <div
                    className="collapse navbar-collapse"
                    id="navbarSupportedContent"
                  >
                    <ul className="navbar-nav me-auto  mb-lg-0 pb-4 pt-4">
                      <li
                        className="nav-item"
                        id="resources_item"
                        onMouseEnter={() => setHoveredResources(true)}
                        onMouseLeave={() => setHoveredResources(false)}
                      >
                        <a className="nav-link resources_item" href="#">
                          All Resources
                        </a>
                        <div
                          className={`nav_item_li_box ${hoveredResources ? "hoveredres" : ""}`}
                          id="nav_item_li_box"
                        >
                          <div className="nav_li_item">
                            {category.map((num) => (
                              <Link key={num.id} href={`/category_view/${num.id}`}>
                                {num.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </li>
                     
                      {latestFive.map((boxt, i) => (
                      <li key={i} className="nav-item">
                        <Link className="nav-link" href={`/category_view/${boxt.id}`}>
                          {boxt.name}
                        </Link>
                      </li>
                    ))}
                    </ul>

                    <div className="box_icon">
                      {/* Search Icon */}
                      <i
                        className="fa fa-search"
                        id="searchbox"
                        aria-hidden="true"
                        onClick={toggleSearchbox}
                      ></i>
                      <div
                        className="nav_item_li_box3"
                        id="nav_item_li_box3"
                        style={{
                          top: searchBoxVisible ? (isMobile ? "20rem" : "4rem") : isMobile ? "-20rem" : "-4rem",
                          opacity: searchBoxVisible ? 1 : 0,
                          display: searchBoxVisible ? "block" : "none",
                        }}
                      >
                         <div className="nav_li_item3 d-flex align-items-center">
                            <p className="ms-2 mb-0">Search</p>
                            <form onSubmit={handleSubmitbox} className="d-flex ms-2">
                              <input
                                type="text"
                                name="search_form"
                                placeholder="Search Your Item"
                                className="search_form form-control"
                                value={form.data.search_form}
                                onChange={e => form.setData('search_form', e.target.value)}
                              />
                              <button type="submit" className="search_icon_button btn btn-outline-secondary ms-2">
                                <i className="fa fa-search search_icon" aria-hidden="true"></i>
                              </button>
                            </form>
                          </div>

                      </div>

                      {/* User Icon */}

                      {isLogin ? 
                       <i
                        className="fa fa-user-circle"
                        id="user_cercle_top"
                        aria-hidden="true"
                        onClick={toggleUserBox}
                      ></i>
                      :  
                     <Link href="/customer/login"><i
                        className="fa fa-user-circle"
                        aria-hidden="true"
                      ></i></Link>
                    }
                     

                      <div
                        className="nav_item_li_box4"
                        id="nav_item_li_box4"
                        style={{
                          display: userBoxVisible ? "block" : "none",
                          top: isMobile ? "20rem" : undefined,
                          right: isMobile ? "90px" : undefined,
                        }}
                      >
                       
                        <div className="nav_li_item4">
                        
                          <div className="user_head_img_box" style={{marginLeft:"-60px"}}>
                            <h4><CircleUserRound />{customer}</h4>
                          </div>
                          <div className="list_headnav_item" style={{
                            marginLeft:"-7px"
                          }}>
                            <Link href="/invoice"><ListOrdered />My Order</Link>
                            <Link href="#"><FileUser />Profile</Link>
                            <Link href="/customer/logout"><LogOut />Logout</Link>
                          </div>
                        </div>
                      </div>
                        
                      {/* Cart Icon */}
                      <div className="adcartbox">
 <i
                        className="fa fa-cart-plus"
                        id="cart_button"
                        aria-hidden="true"
                        onClick={toggleCartBox}
                      ></i>
                      <div className="cartcount" id="cartcount">
                        {count}
                      </div>
                      </div>
                     
                      {cartBoxVisible && (
                        <div
                          className="nav_item_li_box5"
                          id="nav_item_li_box5"
                          style={{
                            display: "block",
                            ...dropdownPosition,
                          }}
                        >
                          <div className="nav_li_item5">
                            <div className="select_cart_menu">
                              {cartArray.length > 0 ? (
                                cartArray.map(
                                  (item) =>
                                    item.product && (
                                      <div
                                        key={item.id ?? item.product.id}
                                        className="select_cart_item"
                                      >
                                        <button
                                          className="select_delete_btn"
                                          onClick={() => handleCartRemove(item.product.id)}
                                        >
                                          ×
                                        </button>
                                        <img
                                          src={`/storage/${item.product.img1 || "placeholder.png"}`}
                                          alt={item.product.title ?? "Product Image"}
                                          className="select_cart_img"
                                        />
                                        <div className="select_cart_info">
                                          <div className="select_cart_name ms-2">{item.product.title}</div>
                                          <div className="select_cart_price ms-2">
                                            {item.quantity} × {item.product.price} TK
                                          </div>
                                        </div>
                                      </div>
                                    )
                                )
                              ) : (
                                <p>Your cart is empty.</p>
                              )}
                              {isLogin ?
                              <Link href="/cart">
                                <button className="button_box me-2">
                                  <i className="fa fa-shopping-bag me-2"></i>Continue Shopping
                                </button>
                              </Link>: <Link href="/customer/login2">
                                <button className="button_box me-2">
                                  <i className="fa fa-shopping-bag me-2"></i>Continue Shopping
                                </button>
                              </Link>}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Flash success message */}
      {flash.success && (
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          {flash.success}
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="alert"
            aria-label="Close"
          ></button>
        </div>
      )}
    </>
  );
};

export default NavBar;
