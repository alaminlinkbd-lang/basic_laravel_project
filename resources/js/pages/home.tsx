import React, { useEffect, useState, useRef } from "react";

const HomePage: React.FC = () => {
  // State for toggleable elements
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [searchBoxVisible, setSearchBoxVisible] = useState(false);
  const [userBoxVisible, setUserBoxVisible] = useState(false);
  const [cartBoxVisible, setCartBoxVisible] = useState(false);
  const [hoveredResources, setHoveredResources] = useState(false);
  const [hoveredBanner, setHoveredBanner] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const carouselContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = carouselTrackRef.current;
    const container = carouselContainerRef.current;

    if (!track || !container) return; // early exit if refs are not ready

    const itemWidth = 300; // Fixed width
    const itemMargin = 20;

    // Clone first 5 items for infinite loop effect
    const firstFew = Array.from(track.children).slice(0, 5);
    firstFew.forEach((item) => {
      const clone = item.cloneNode(true);
      track.appendChild(clone);
    });

    let visibleItems = Math.floor((container.offsetWidth + itemMargin) / (itemWidth + itemMargin));
    const totalItems = track.children.length - 5; // Exclude cloned ones
    let currentIndex = 0;
    let slideInterval: NodeJS.Timeout;

    const slide = () => {
      currentIndex++;
      const maxIndex = totalItems;

      track.style.transition = 'transform 1s ease';
      track.style.transform = `translateX(-${currentIndex * (itemWidth + itemMargin)}px)`;

      if (currentIndex === maxIndex) {
        setTimeout(() => {
          track.style.transition = 'none';
          track.style.transform = 'translateX(0)';
          currentIndex = 0;
        }, 1000);
      }
    };

    const handleResize = () => {
      visibleItems = Math.floor((container.offsetWidth + itemMargin) / (itemWidth + itemMargin));
      currentIndex = 0;
      track.style.transition = 'none';
      track.style.transform = 'translateX(0)';
      clearInterval(slideInterval);
      slideInterval = setInterval(slide, 5000);
    };

    slideInterval = setInterval(slide, 5000);
    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(slideInterval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // =================== Responsive Handling =====================
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // =================== Scroll Nav Show/Hide =====================
  useEffect(() => {
    let lastScrollTop = 0;

    const handleScroll = () => {
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
      if (currentScroll < lastScrollTop) {
        setNavHidden(false);
      } else {
        setNavHidden(true);
      }
      lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // =================== Toggle Functions =====================
  const toggleSearchbox = () => {
    setSearchBoxVisible(!searchBoxVisible);
  };

  const toggleUserBox = () => {
    setUserBoxVisible(!userBoxVisible);
  };

  const toggleCartBox = () => {
    setCartBoxVisible(!cartBoxVisible);
  };

  return (
    <>
      <div className={`navHead fixed ${navHidden ? "hide" : ""}`} id="navHead">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <nav className="navbar navbar-expand-lg navbar-light">
                <div className="container-fluid">
                  <a className="navbar-brand me-5" href="/index.html">
                    <img
                      className="brandLogo"
                      src="/img/logo/Untitled-1.jpg"
                      alt=""
                    />
                  </a>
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
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                      <li 
                        className="nav-item" 
                        id="resources_item"
                        onMouseEnter={() => setHoveredResources(true)}
                        onMouseLeave={() => setHoveredResources(false)}
                      >
                        <a className="nav-link resources_item" href="#">
                          All Resources
                        </a>
                        <div className={`nav_item_li_box ${hoveredResources ? 'hoveredres' : ''}`} id="nav_item_li_box">
                          <div className="nav_li_item">
                            <a href="#">Admission Form</a>
                            <a href="#">Banner</a>
                            <a href="#">Calendar</a>
                            <a href="#">Calligraahy and Tyaograahy</a>
                            <a href="#">Certificate</a>
                            <a href="#">aremium Font</a>
                            <a href="#">aremium Font</a>
                            <a href="#">Business Card</a>
                            <a href="#">Cash Memo</a>
                            <a href="#">Certificate Design</a>
                            <a href="#">Social Media Ads Design</a>
                            <a href="#">Comaany arofile</a>
                          </div>
                        </div>
                      </li>
                      <li 
                        className="nav-item" 
                        id="bannerbox_design"
                        onMouseEnter={() => setHoveredBanner(true)}
                        onMouseLeave={() => setHoveredBanner(false)}
                      >
                        <a className="nav-link" href="#">
                          PLP design
                        </a>
                        <div className={`nav_item_li_box2 ${hoveredBanner ? 'hoveredres' : ''}`} id="nav_item_li_box2">
                          <div className="nav_li_item2">
                            <a href="#">Mahfil Banner Design PLP</a>
                            <a href="#">Mahfil Poster PLP</a>
                            <a href="#">Poster Design PLP</a>
                            <a href="#">Dawat Card PLP</a>
                            <a href="#">Liflet PLP</a>
                            <a href="#">Mandala Design PLP</a>
                          </div>
                        </div>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#">
                          Premium Fonts
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#">
                          Free Resources
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#">
                          Tutorials
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="#">
                          Our Courses
                        </a>
                      </li>
                    </ul>
                    <div className="box_icon">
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
                          top: searchBoxVisible ? (isMobile ? '20rem' : '4rem') : (isMobile ? '-20rem' : '-4rem'),
                          opacity: searchBoxVisible ? 1 : 0,
                          display: searchBoxVisible ? 'block' : 'none'
                        }}
                      >
                        <div className="nav_li_item3 d-flex">
                          <p className="ms-2">Search</p>
                          <form action="" method="post">
                            <input
                              type="text"
                              name="search_form"
                              placeholder="Search Your Item"
                              className="search_form"
                            />
                            <button type="submit" className="search_icon_button">
                              <i
                                className="fa fa-search search_icon"
                                aria-hidden="true"
                              ></i>
                            </button>
                          </form>
                        </div>
                      </div>
                      <i
                        className="fa fa-user-circle"
                        id="user_cercle_top"
                        aria-hidden="true"
                        onClick={toggleUserBox}
                      ></i>
                      <div 
                        className="nav_item_li_box4" 
                        id="nav_item_li_box4"
                        style={{
                          display: userBoxVisible ? 'block' : 'none',
                          top: isMobile ? '20rem' : undefined,
                          right: isMobile ? '90px' : undefined
                        }}
                      >
                        <div className="nav_li_item4">
                          <div className="user_head_img_box">
                            <img
                              src="/img/happy-man-ai-generated-portrait-user-profile_1119669-1.avif"
                              className="user_img_box_a"
                              alt=""
                            />
                            <p>Rubel Hossain</p>
                          </div>
                          <div className="list_headnav_item">
                            <a href="/order_list.html">My Order</a>
                            <a href="#">Balance</a>
                            <a href="#">Logout</a>
                          </div>
                        </div>
                      </div>
                      <i
                        className="fa fa-cart-plus"
                        id="cart_button"
                        aria-hidden="true"
                        onClick={toggleCartBox}
                      ></i>

                      <div 
                        className="nav_item_li_box5" 
                        id="nav_item_li_box5"
                        style={{
                          display: cartBoxVisible ? 'block' : 'none',
                          top: isMobile ? '20rem' : undefined,
                          right: isMobile ? '90px' : undefined
                        }}
                      >
                        <div className="nav_li_item5">
                          <div className="select_cart_menu">
                            <div className="select_cart_item">
                              <button className="select_delete_btn">×</button>
                              <img
                                src="/img/item (5).jpg"
                                alt="Product"
                                className="select_cart_img"
                              />
                              <div className="select_cart_info">
                                <div className="select_cart_name ms-2">
                                  Product Name
                                </div>
                                <div className="select_cart_price ms-2">$12.99</div>
                              </div>
                            </div>

                            <div className="select_cart_item">
                              <button className="select_delete_btn">×</button>
                              <img
                                src="/img/item (5).jpg"
                                alt="Product"
                                className="select_cart_img"
                              />
                              <div className="select_cart_info">
                                <div className="select_cart_name ms-2">
                                  Another Item
                                </div>
                                <div className="select_cart_price ms-2">$15.00</div>
                              </div>
                            </div>
                            <a href="/total_page.html">
                              <button className="button_box me-2">
                                <i className="fa fa-shopping-bag me-2"></i>
                                Continue Shopping
                              </button>
                            </a>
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
              <h1 className="category_heading_00">
                The Largest Platform of Graphic Resources in Bangladesh
              </h1>
              <div className="category_00_box">
                <select
                  className="form-select form-select-lg search_select_box000"
                  name=""
                  id=""
                >
                  <option selected>Design</option>
                  <option value="">Banner Design</option>
                  <option value="">Liflet Design</option>
                  <option value="">Icon Design</option>
                </select>
                <input type="text" className="input_box_text00" 
                              placeholder="Search Your Item" />
                <i className="fa fa-search search_icon00" aria-hidden="true"></i>
              </div>
            </div>
            <div className="category_box_list0003">
              <div className="caro_box_00_carousel-container" ref={carouselContainerRef}>
                <div className="caro_box_00_carousel-track" ref={carouselTrackRef}>
                  {[
                    "/img/item (1).jpg",
                    "/img/item (2).jpg",
                    "/img/item (3).jpg",
                    "/img/item (5).jpg",
                    "/img/item (6).jpg",
                    "/img/item (1).jpg",
                    "img/item (2).jpg",
                    "/img/item (3).jpg",
                    "/img/item (4).jpg",
                    "/img/item (5).jpg",
                  ].map((src, i) => (
                    <a href="/product_view.html" key={i}>
                      <div className={`caro_box_00_carousel-item caro_box_00_${i + 1}`}>
                        <img className="caro_img000" src={src} alt="" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carosole */}
      <div className="container margin_top diplay_none">
        <div className="row">
          <div className="col-md-9">
            <div className="this_caro_wrapper" id="this_caro_container">
              {/* Images */}
              <div className="this_caro_img ">
                <img src="/img/caro (1).jpg" alt="" />
                <h3 className="caro_cat_tex">EXPLORE YOUR DESIGN</h3>
                <p className="caro_cat_tex">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Blanditiis, consequuntur enim quam dolorum ab temporibus
                  repudiandae alias eaque natus dignissimos.
                </p>
                <button className="button_box me-2 caro_cat_tex">
                  <i className="fa fa-shopping-bag me-2"></i>Continue Shopping
                </button>
              </div>

              <img
                className="this_caro_img "
                src="/img/274015308_1139615536824453_7720531475403646145_n.jpg"
                alt="Image 2"
              />
              <div className="this_caro_img this_caro_active caro_item_box_add">
                <img
                  className="caroImg_item"
                  src="/img/happy-man-ai-generated-portrait-user-profile_1119669-1.avif"
                  alt="Image 1"
                />
                <div className="banner_add_box">
                  <div className="banner_flex_box">
                    <div className="rectangel_box"></div>
                    <p className="rectangel_box">Banner Design</p>
                  </div>
                </div>
              </div>

              <img
                className="this_caro_img"
                src="/img/caro (1).jpg"
                alt="Image 3"
              />

              {/* Indicators */}
              <div className="this_caro_indicators" id="this_caro_indicators">
                <span className="this_caro_dot this_caro_dot_active"></span>
                <span className="this_caro_dot"></span>
                <span className="this_caro_dot"></span>
                <span className="this_caro_dot"></span>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="offer_box">
              <img src="./img/offer.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      {/* policy */}
      <div className="container policyboxhead mt-5 mb-5">
        <div className="row">
          <div className="col-md-3">
            <div className="policybox">
              <div className="policyItem">
                <i className="fa fa-caret-right" aria-hidden="true"></i>
                <p>Fast Delivary</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policybox">
              <div className="policyItem">
                <i className="fa fa-laptop" aria-hidden="true"></i>
                <p>Custom Desgin</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policybox">
              <div className="policyItem">
                <i className="fa-solid fa-wallet"></i>
                <p>Money Save</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="policybox">
              <div className="policyItem">
                <i className="fa-solid fa-headset"></i>
                <p>24/7 Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Heading */}
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="heading_left">
              <h1>New Design</h1>
              <div className="head_border"></div>
            </div>
          </div>
        </div>
      </div>

      {/* New Item */}
      <div className="container">
        <div className="row">
          <div className="grid_container">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <a href="product_view.html" key={num}>
                <div className="grid_item">
                  <img
                    className="item_img"
                    src={`/img/item (${num}).jpg`}
                    alt="Product"
                  />
                  <div className="backgroundshadow grid_box_item"></div>
                  <i className="fa-regular fa-eye grid_box_item"></i>
                  <i
                    className="fa fa-cart-arrow-down grid_box_item"
                    aria-hidden="true"
                  ></i>
                  <p className="price grid_box_item">150 TK</p>
                  <h3 className="grid_box_item box_title">
                    July andolon leaflet
                  </h3>
                  <div className="user_item_box grid_box_item">
                    <img
                      src="/img/happy-man-ai-generated-portrait-user-profile_1119669-1.avif"
                      className="user_img_box_a"
                      alt=""
                    />
                    <p>Rubel Hossain</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Heading */}
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <div className="heading_left">
              <h1>TOP SELL</h1>
              <div className="head_border"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Item */}
      <div className="container">
        <div className="row">
          <div className="grid_container">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <a href="product_view.html" key={num}>
                <div className="grid_item">
                  <img
                    className="item_img"
                    src={`/img/item (${num}).jpg`}
                    alt="Product"
                  />
                  <div className="backgroundshadow grid_box_item"></div>
                  <i className="fa-regular fa-eye grid_box_item"></i>
                  <i
                    className="fa fa-cart-arrow-down grid_box_item"
                    aria-hidden="true"
                  ></i>
                  <p className="price grid_box_item">58 TK</p>
                  <h3 className="grid_box_item box_title">Food Item</h3>
                  <div className="user_item_box grid_box_item">
                    <img
                      src="/img/happy-man-ai-generated-portrait-user-profile_1119669-1.avif"
                      className="user_img_box_a"
                      alt=""
                    />
                    <p>Rubel Hossain</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-dark text-white pt-5 pb-4 mt-3">
        <div className="container text-md-left">
          <div className="row">
            {/* About */}
            <div className="col-md-4 col-lg-4 col-xl-3 mx-auto mb-4">
              <h5 className="text-uppercase fw-bold mb-3">ChayatalBD</h5>
              <p>
                We sell creative digital design products, providing
                high-quality solutions for modern businesses and startups.
              </p>
            </div>

            {/* Products */}
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-3">Products</h6>
              <ul className="list-unstyled">
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                  >
                    Web Templates
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                  >
                    UI Kits
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                  >
                    Logos
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                  >
                    Graphics
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="col-md-3 col-lg-2 col-xl-2 mx-auto mb-4">
              <h6 className="text-uppercase fw-bold mb-3">Support</h6>
              <ul className="list-unstyled">
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                  >
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                  >
                    Shipping
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                  >
                    Returns
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-white text-decoration-none"
                  >
                    Orders
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">
              <h6 className="text-uppercase fw-bold mb-3">Contact</h6>
              <p>
                <i className="fa fa-home me-3"></i> Dhaka, Bangladesh
              </p>
              <p>
                <i className="fa fa-envelope me-3"></i>{" "}
                support@chayatalbd.com
              </p>
              <p>
                <i className="fa fa-phone me-3"></i> +880 1234 567 890
              </p>
              <p>
                <i className="fa fa-print me-3"></i> +880 0987 654 321
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default HomePage;