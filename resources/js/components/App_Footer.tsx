// components/Footer.tsx
import React from "react";

const Footer: React.FC = () => {
  return (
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
  );
};

export default Footer;
