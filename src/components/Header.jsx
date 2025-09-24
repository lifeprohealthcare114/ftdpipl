import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "../style/Header.css";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const toggleNavbar = () => setIsOpen(!isOpen);
  const location = useLocation();

  // Scroll detection for sticky navbar & scrollspy on Home
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      if (location.pathname === "/") {
        const sections = ["home", "about", "services"];
        let currentSection = "home";

        sections.forEach((sectionId) => {
          const section = document.getElementById(sectionId);
          if (section) {
            const sectionTop = section.offsetTop - 100; // offset for navbar
            if (window.scrollY >= sectionTop) {
              currentSection = sectionId;
            }
          }
        });
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [location.pathname]);

  const navItems = [
    { name: "Home", path: "/", id: "home", scroll: true },
    { name: "About Us", path: "/about", id: "about", scroll: false },
    { name: "Technology", path: "/technology", id: "", scroll: false },
    { name: "Target Sector", path: "/target-sector", id: "", scroll: false },
    { name: "Capabilities", path: "/capabilities", id: "", scroll: false },
  ];

  return (
    <nav className={`navbar navbar-expand-lg navbar-light bg-white sticky-top ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="/futuretech_logo.png"
            alt="Futuretech Dynamics"
            className={`logo-img me-2 ${scrolled ? "logo-small" : ""}`}
          />
        </Link>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleNavbar}
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className={`navbar-toggler-icon ${isOpen ? "d-none" : ""}`}></span>
          <i className={`bi bi-x-lg text-primary fs-4 ${isOpen ? "" : "d-none"}`}></i>
        </button>

        {/* Navigation */}
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {navItems.map((item, index) => {
              const isActive =
                (item.scroll && activeSection === item.id && location.pathname === "/") ||
                (!item.scroll && location.pathname === item.path);

              return (
                <li className="nav-item mx-2" key={index}>
                  {item.scroll && location.pathname === "/" ? (
                    <a
                      className={`nav-link fw-medium position-relative custom-hover ${isActive ? "active-page" : ""}`}
                      href={`#${item.id}`}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                      <span className="nav-underline"></span>
                    </a>
                  ) : (
                    <Link
                      className={`nav-link fw-medium position-relative custom-hover ${isActive ? "active-page" : ""}`}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                      <span className="nav-underline"></span>
                    </Link>
                  )}
                </li>
              );
            })}

            {/* Contact Us Button */}
            <li className="nav-item mx-2">
              <Link
                className={`btn btn-primary text-white px-4 py-2 rounded-pill ${
                  location.pathname === "/contact" ? "active-page" : ""
                }`}
                to="/contact"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
