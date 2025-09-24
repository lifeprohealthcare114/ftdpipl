import React from "react";
import "../style/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Main Footer */}
      <div className="footer-main py-4">
        <div className="container-fluid">
          <div className="row g-4 align-items-start footer-row">

            {/* FTD Logo / Info */}
            <div className="col-lg-2 col-md-6">
              <div className="footer-section">
                <div className="footer-logo mb-2">
                  <h3 className="text-dark fw-bold">
                    <i className="bi bi-building-gear me-2 text-primary"></i>
                    FutureTech Dynamics
                  </h3>
                  <p className="text-muted small mb-0">
                    Advanced RF & Microwave Solutions
                  </p>
                </div>
                <p className="footer-description text-muted mb-0">
                  Leading the future of automotive technology with innovative ADAS systems,
                  RF solutions, and cutting-edge antenna designs.
                </p>
              </div>
            </div>

            {/* Products */}
            <div className="col-lg-2 col-md-6">
              <div className="footer-section">
                <h5 className="footer-title text-primary mb-3">Products</h5>
                <ul className="footer-links list-unstyled mb-0">
                  <li className="mb-2">
                    <a href="/sharkfin" className="footer-link text-muted">
                      Shark Fin Antenna
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/adas" className="footer-link text-muted">
                      ADAS Module
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/wireless" className="footer-link text-muted">
                      Wireless Components
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/tpmskeyless" className="footer-link text-muted">
                      TPMS & Keyless Entry
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/dronesolutions" className="footer-link text-muted">
                      Drone Solutions
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quick Links */}
            <div className="col-lg-2 col-md-6">
              <div className="footer-section">
                <h5 className="footer-title text-primary mb-3">Quick Links</h5>
                <ul className="footer-links list-unstyled mb-0">
                  <li className="mb-2">
                    <a href="/mediadownloads" className="footer-link text-muted">
                      <i className="bi bi-camera-video me-1"></i>Media & Downloads
                    </a>
                  </li>
                  <li className="mb-2">
                    <a href="/careers" className="footer-link text-muted">
                      <i className="bi bi-briefcase me-1"></i>Careers
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Info */}
            <div className="col-lg-3 col-md-6">
              <div className="footer-section">
                <h5 className="footer-title text-primary mb-3">Contact Info</h5>
                <div className="contact-item d-flex align-items-start mb-2">
                  <i className="bi bi-geo-alt-fill text-primary me-3 mt-1"></i>
                  <div>
                    <p className="text-muted small mb-0">
                      PIPL FutureTech Dynamics<br />
                      Vadodara – 390001, Gujarat, INDIA
                    </p>
                  </div>
                </div>
                <div className="contact-item d-flex align-items-start mb-2">
                  <i className="bi bi-telephone-fill text-primary me-3 mt-1"></i>
                  <div>
                    <p className="text-muted small mb-0">
                      <a href="tel:+919173300247" className="text-muted text-decoration-none">+91 9173300247</a>
                    </p>
                    <p className="text-muted small mb-0">
                      <a href="tel:+919537195959" className="text-muted text-decoration-none">+91 95371 95959</a>
                    </p>
                  </div>
                </div>
                <div className="contact-item d-flex align-items-start mb-2">
                  <i className="bi bi-envelope-fill text-primary me-3 mt-1"></i>
                  <div>
                    <p className="text-muted small mb-0">
                      <a href="mailto:info@futuretechdynamics.in" className="text-muted text-decoration-none">
                        info@futuretechdynamics.in
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Follow Us */}
            <div className="col-lg-1 col-md-6">
              <div className="footer-section">
                <h5 className="footer-title text-primary mb-3">Follow Us</h5>
               <div className="social-icons d-flex flex-row flex-wrap-none">
  <a href="https://www.facebook.com/FuturetechDynamics" target="_blank" rel="noopener noreferrer" className="social-icon me-3 mb-2">
    <i className="bi bi-facebook"></i>
  </a>
  <a href="https://www.instagram.com/FuturetechDynamics" target="_blank" rel="noopener noreferrer" className="social-icon me-3 mb-2">
    <i className="bi bi-instagram"></i>
  </a>
  <a href="https://www.youtube.com/@FuturetechDynamics" target="_blank" rel="noopener noreferrer" className="social-icon me-3 mb-2">
    <i className="bi bi-youtube"></i>
  </a>
  <a href="https://www.linkedin.com/company/futuretech-dynamics" target="_blank" rel="noopener noreferrer" className="social-icon mb-2">
    <i className="bi bi-linkedin"></i>
  </a>
</div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="gradient-line"></div>
        <div className="container text-center text-md-start py-2">
          <p className="copyright-text text-white small mb-0">
            © {new Date().getFullYear()} FutureTech Dynamics. All rights reserved. |
            <a href="/legal" className="legal-link text-decoration-none ms-1">Privacy & Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
