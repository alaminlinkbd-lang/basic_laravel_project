import { Head, Link } from '@inertiajs/react'
import { useState, useEffect } from 'react'
import Layout from '@/layouts/MainLayout'

export default function Home() {
  const [lastScrollTop, setLastScrollTop] = useState(0)
  const [navHidden, setNavHidden] = useState(false)
  const [searchBoxVisible, setSearchBoxVisible] = useState(false)
  const [userBoxVisible, setUserBoxVisible] = useState(false)
  const [cartBoxVisible, setCartBoxVisible] = useState(false)
  const [resourcesHovered, setResourcesHovered] = useState(false)
  const [bannerHovered, setBannerHovered] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const carouselItems = [
    { id: 1, img: '/img/item (1).jpg' },
    { id: 2, img: '/img/item (2).jpg' },
    { id: 3, img: '/img/item (3).jpg' },
    { id: 4, img: '/img/item (5).jpg' },
    { id: 5, img: '/img/item (6).jpg' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop
      if (currentScroll > lastScrollTop && currentScroll > 50) {
        setNavHidden(true)
      } else {
        setNavHidden(false)
      }
      setLastScrollTop(currentScroll <= 0 ? 0 : currentScroll)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollTop])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % carouselItems.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const toggleSearchBox = () => {
    setSearchBoxVisible(!searchBoxVisible)
    setUserBoxVisible(false)
    setCartBoxVisible(false)
  }

  const toggleUserBox = () => {
    setUserBoxVisible(!userBoxVisible)
    setSearchBoxVisible(false)
    setCartBoxVisible(false)
  }

  const toggleCartBox = () => {
    setCartBoxVisible(!cartBoxVisible)
    setSearchBoxVisible(false)
    setUserBoxVisible(false)
  }

  const products = [
    { id: 1, img: '/img/item (1).jpg', price: 150, title: 'July andolon leaflet' },
    { id: 2, img: '/img/item (2).jpg', price: 58, title: 'Food Item' },
    { id: 3, img: '/img/item (3).jpg', price: 58, title: 'Food Item' },
    { id: 4, img: '/img/item (4).jpg', price: 58, title: 'Food Item' },
    { id: 5, img: '/img/item (5).jpg', price: 58, title: 'Food Item' },
    { id: 6, img: '/img/item (6).jpg', price: 58, title: 'Food Item' },
    { id: 7, img: '/img/item (7).jpg', price: 58, title: 'Food Item' },
    { id: 8, img: '/img/item (8).jpg', price: 58, title: 'Food Item' },
  ]

  return (
    <Layout>
      <Head title="Home" />
      
      {/* Navbar */}
      <div className={`navHead fixed ${navHidden ? 'hide' : ''}`}>
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <nav className="navbar navbar-expand-lg navbar-light">
                <div className="container-fluid">
                  <Link className="navbar-brand me-5" href="/">
                    <img className="brandLogo" src="/img/logo/Untitled-1.jpg" alt="Logo" />
                  </Link>
                  <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                    <span className="navbar-toggler-icon"></span>
                  </button>
                  
                  <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                      <li className="nav-item" 
                          onMouseEnter={() => setResourcesHovered(true)}
                          onMouseLeave={() => setResourcesHovered(false)}>
                        <Link className="nav-link resources_item" href="#">All Resources</Link>
                        <div className={`nav_item_li_box ${resourcesHovered ? 'hoveredres' : ''}`}>
                          <div className="nav_li_item">
                            <Link href="#">Admission Form</Link>
                            <Link href="#">Banner</Link>
                            <Link href="#">Calendar</Link>
                            <Link href="#">Calligraahy and Tyaograahy</Link>
                            <Link href="#">Certificate</Link>
                            <Link href="#">aremium Font</Link>
                            <Link href="#">Business Card</Link>
                            <Link href="#">Cash Memo</Link>
                            <Link href="#">Certificate Design</Link>
                            <Link href="#">Social Media Ads Design</Link>
                            <Link href="#">Comaany arofile</Link>
                          </div>
                        </div>
                      </li>
                      
                      <li className="nav-item" 
                          onMouseEnter={() => setBannerHovered(true)}
                          onMouseLeave={() => setBannerHovered(false)}>
                        <Link className="nav-link" href="#">PLP design</Link>
                        <div className={`nav_item_li_box2 ${bannerHovered ? 'hoveredres' : ''}`}>
                          <div className="nav_li_item2">
                            <Link href="#">Mahfil Banner Design PLP</Link>
                            <Link href="#">Mahfil Poster PLP</Link>
                            <Link href="#">Poster Design PLP</Link>
                            <Link href="#">Dawat Card PLP</Link>
                            <Link href="#">Liflet PLP</Link>
                            <Link href="#">Mandala Design PLP</Link>
                          </div>
                        </div>
                      </li>
                      
                      <li className="nav-item"><Link className="nav-link" href="#">Premium Fonts</Link></li>
                      <li className="nav-item"><Link className="nav-link" href="#">Free Resources</Link></li>
                      <li className="nav-item"><Link className="nav-link" href="#">Tutorials</Link></li>
                      <li className="nav-item"><Link className="nav-link" href="#">Our Courses</Link></li>
                    </ul>
                    
                    <div className="box_icon">
                      <i className="fa fa-search" onClick={toggleSearchBox}></i>
                      
                      <div className={`nav_item_li_box3 ${searchBoxVisible ? 'visible' : ''}`}>
                        <div className="nav_li_item3 d-flex">
                          <p className="ms-2">Search</p>
                          <form action="" method="post">
                            <input type="text" name="search_form" placeholder="Search Your Item" className="search_form" />
                            <button type="submit" className="search_icon_button">
                              <i className="fa fa-search search_icon"></i>
                            </button>
                          </form>
                        </div>
                      </div>
                      
                      <i className="fa fa-user-circle" onClick={toggleUserBox}></i>
                      <div className={`nav_item_li_box4 ${userBoxVisible ? 'visible' : ''}`}>
                        <div className="nav_li_item4">
                          <div className="user_head_img_box">
                            <img src="/img/happy-man-ai-generated-portrait-user-profile_1119669-1.avif" className="user_img_box_a" alt="" />
                            <p>Rubel Hossain</p>
                          </div>
                          <div className="list_headnav_item">
                            <Link href="/order_list">My Order</Link>
                            <Link href="#">Balance</Link>
                            <Link href="#">Logout</Link>
                          </div>
                        </div>
                      </div>
                      
                      <i className="fa fa-cart-plus" onClick={toggleCartBox}></i>
                      <div className={`nav_item_li_box5 ${cartBoxVisible ? 'visible' : ''}`}>
                        <div className="nav_li_item5">
                          <div className="select_cart_menu">
                            <div className="select_cart_item">
                              <button className="select_delete_btn">×</button>
                              <img src="/img/item (5).jpg" alt="Product" className="select_cart_img" />
                              <div className="select_cart_info">
                                <div className="select_cart_name ms-2">Product Name</div>
                                <div className="select_cart_price ms-2">$12.99</div>
                              </div>
                            </div>
                            <div className="select_cart_item">
                              <button className="select_delete_btn">×</button>
                              <img src="/img/item (5).jpg" alt="Product" className="select_cart_img" />
                              <div className="select_cart_info">
                                <div className="select_cart_name ms-2">Another Item</div>
                                <div className="select_cart_price ms-2">$15.00</div>
                              </div>
                            </div>
                            <Link href="/total_page">
                              <button className="button_box me-2">
                                <i className="fa fa-shopping-bag me-2"></i>Continue Shopping
                              </button>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Search Box Container */}
      <div className="container-fluid search_container_box">
        <div className="row">
          <div className="col-md-12">
            <div className="category_search_box">
              <h1 className="category_heading_00">The Largest Platform of Graphic Resources in Bangladesh</h1>
              <div className="category_00_box">
                <select className="form-select form-select-lg search_select_box000">
                  <option selected>Design</option>
                  <option value="">Banner Design</option>
                  <option value="">Liflet Design</option>
                  <option value="">Icon Design</option>
                </select>
                <input type="text" className="input_box_text00" />
                <i className="fa fa-search search_icon00"></i>
              </div>
            </div>
            
            <div className="category_box_list0003">
              <div className="caro_box_00_carousel-container">
                <div 
                  className="caro_box_00_carousel-track"
                  style={{ transform: `translateX(-${currentIndex * 320}px)` }}
                >
                  {[...carouselItems, ...carouselItems.slice(0, 5)].map((item, index) => (
                    <Link key={`${item.id}-${index}`} href="/product_view">
                      <div className="caro_box_00_carousel-item">
                        <img className="caro_img000" src={item.img} alt="" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Section */}
      <div className="container policyboxhead mt-5 mb-5">
        <div className="row">
          <div className="col-md-3">
            <div className="policyItem">
              <i className="fa fa-caret-right"></i>
              <p>Fast Delivary</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policyItem">
              <i className="fa fa-laptop"></i>
              <p>Custom Desgin</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policyItem">
              <i className="fa-solid fa-wallet"></i>
              <p>Money Save</p>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policyItem">
              <i className="fa-solid fa-headset"></i>
              <p>24/7 Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* New Items Section */}
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="heading_left">
              <h1>New Design</h1>
              <div className="head_border"></div>
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="grid_container">
            {products.map(product => (
              <Link key={product.id} href="/product_view">
                <div className="grid_item">
                  <img className="item_img" src={product.img} alt="" />
                  <div className="backgroundshadow grid_box_item"></div>
                  <i className="fa-regular fa-eye grid_box_item"></i>
                  <i className="fa fa-cart-arrow-down grid_box_item"></i>
                  <p className="price grid_box_item">{product.price} TK</p>
                  <h3 className="grid_box_item box_title">{product.title}</h3>
                  <div className="user_item_box grid_box_item">
                    <img src="/img/happy-man-ai-generated-portrait-user-profile_1119669-1.avif" className="user_img_box_a" alt="" />
                    <p>Rubel Hossain</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Top Sell Section */}
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="heading_left">
              <h1>TOP SELL</h1>
              <div className="head_border"></div>
            </div>
          </div>
        </div>
        
        <div className="row">
          <div className="grid_container">
            {products.map(product => (
              <Link key={`top-${product.id}`} href="/product_view">
                <div className="grid_item">
                  <img className="item_img" src={product.img} alt="" />
                  <div className="backgroundshadow grid_box_item"></div>
                  <i className="fa-regular fa-eye grid_box_item"></i>
                  <i className="fa fa-cart-arrow-down grid_box_item"></i>
                  <p className="price grid_box_item">{product.price} TK</p>
                  <h3 className="grid_box_item box_title">{product.title}</h3>
                  <div className="user_item_box grid_box_item">
                    <img src="/img/happy-man-ai-generated-portrait-user-profile_1119669-1.avif" className="user_img_box_a" alt="" />
                    <p>Rubel Hossain</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white pt-5 pb-4 mt-3">
        <div className="container text-md-left">
          <div className="row">
            <div className="col-md-4 col-lg-4 col-xl-3 mx-auto mb-4">
              <h5 className="text-uppercase fw-bold mb-3">ChayatalBD</h5>
              <p>We sell creative digital design products, providing high-quality solutions for modern businesses and startups.</p>
            </div>
            
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-3">Products</h6>
              <ul className="list-unstyled">
                <li><Link href="#" className="text-white text-decoration-none">Web Templates</Link></li>
                <li><Link href="#" className="text-white text-decoration-none">UI Kits</Link></li>
                <li><Link href="#" className="text-white text-decoration-none">Logos</Link></li>
                <li><Link href="#" className="text-white text-decoration-none">Graphics</Link></li>
              </ul>
            </div>
            
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-3">Support</h6>
              <ul className="list-unstyled">
                <li><Link href="#" className="text-white text-decoration-none">FAQs</Link></li>
                <li><Link href="#" className="text-white text-decoration-none">Shipping</Link></li>
                <li><Link href="#" className="text-white text-decoration-none">Returns</Link></li>
                <li><Link href="#" className="text-white text-decoration-none">Privacy Policy</Link></li>
              </ul>
            </div>
            
            <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
              <h6 className="text-uppercase fw-bold mb-3">Contact</h6>
              <p><i className="bi bi-envelope-fill me-2"></i> info@chayatalbd.org</p>
              <p><i className="bi bi-telephone-fill me-2"></i> +880 1234-567890</p>
              <p><i className="bi bi-geo-alt-fill me-2"></i> 37/1-A, Johuri Moholla, Shyamoli, Mohammadpur, Dhaka-1207.</p>
            </div>
          </div>
          
          <div className="text-center pt-3 border-top mt-4">
            <p className="mb-0">&copy; 2025 ChayatalBD. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </Layout>
  )
}