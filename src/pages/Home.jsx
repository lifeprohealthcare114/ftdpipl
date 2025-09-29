import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

// Swiper for Hero Slider
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// CSS
import "../style/Home.css";

// Images
import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.png";
import hero3 from "../assets/hero3.png";
import companyImg from "../assets/company.png";

// Product Images
import adasImg from "../assets/products/adas.jpeg";
import antennaImg from "../assets/products/sharkfin.png";
import wirelessImg from "../assets/products/wireless.png";
import tpmsImg from "../assets/products/tpms.png";
// import keylessImg from "../assets/products/keyless.png";
// import carplayImg from "../assets/products/carplay.png";

// Hero Slider Content
const heroSlides = [
  {
    img: hero1,
    title: "Leading RF & Microwave Solutions",
    subtitle: "Innovative automotive technology, ADAS, and antenna designs.",
  },
  {
    img: hero2,
    title: "Advanced RADAR & Electronics",
    subtitle: "Precision engineering for global automotive standards.",
  },
  {
    img: hero3,
    title: "Futureproof Automotive Systems",
    subtitle: "Reliable, high-performance solutions designed in India.",
  },
];

// Product Data with paths
const servicesData = [
  {
    img: adasImg,
    title: "ADAS L3 & L4 Systems",
    description: "Advanced driver assistance with custom RADAR development.",
    path: "/adas",
  },
  {
    img: antennaImg,
    title: "Shark Fin Antennas",
    description: "Multi-band antennas with AM/FM, GPS, and LTE integration.",
    path: "/sharkfin",
  },
  {
    img: wirelessImg,
    title: "Wireless Charging & CarPlay",
    description: "Qi-compliant fast wireless charging up to 15W.BLE/Wi-Fi modems for seamless wireless integration.",
    path: "/wireless",
  },
  {
    img: tpmsImg,
    title: "TPMS Solutions & Keyless Entry",
    description: "Real-time tire pressure and temperature monitoring.Secure, encrypted keyless entry with passive functionality.",
    path: "/tpmskeyless",
  },
  // {
  //   img: keylessImg,
  //   title: "Keyless Entry",
  //   description: "Secure, encrypted keyless entry with passive functionality.",
  //   path: "/keyless",
  // },
  // {
  //   img: carplayImg,
  //   title: "CarPlay / Android Auto",
  //   description: "BLE/Wi-Fi modems for seamless wireless integration.",
  //   path: "/carplay",
  // },
];

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section position-relative">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          pagination={{ clickable: true }}
          navigation={true}
        >
          {heroSlides.map((slide, idx) => (
            <SwiperSlide key={idx}>
              <div
                className="hero-slide"
                style={{ backgroundImage: `url(${slide.img})` }}
              >
                <div className="hero-content mb-5" data-aos="fade-up">
                  <h1 className="display-4 fw-bold mb-3">{slide.title}</h1>
                  <p className="lead mb-4">{slide.subtitle}</p>
                  <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
                    <a
                      href="#about"
                      className="btn btn-outline-light btn-lg rounded-pill px-4 py-2"
                    >
                      Learn More
                    </a>
                    <a
                      href="#services"
                      className="btn btn-primary btn-lg rounded-pill px-4 py-2"
                    >
                      Explore Products
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Gradient Divider */}
      <div className="gradient-divider"></div>

      {/* About Section */}
      <section id="about" className="about-section py-5 bg-light">
        <div className="container">
          <div className="row align-items-center flex-column-reverse flex-lg-row">
            <div className="col-lg-6" data-aos="fade-left">
              <h2 className="display-5 fw-bold mb-4">
                About <span className="text-primary">Futuretech Dynamics</span>
              </h2>
              <p className="lead text-muted mb-4">
                Futuretech Dynamics is at the forefront of automotive innovation,
                delivering cutting-edge RF, Microwave, and ADAS solutions.
                Our mission is to engineer the future of mobility with precision,
                reliability, and global excellence.
              </p>
              <ul className="list-unstyled text-muted mb-4">
                <li className="mb-2">✔️ In-house RADAR & ADAS development</li>
                <li className="mb-2">✔️ Testing capability up to 110 GHz</li>
                <li className="mb-2">✔️ Trusted by global automotive leaders</li>
              </ul>
              <Link
                to="/about"
                className="btn btn-primary btn-lg rounded-pill px-4 py-3"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="col-lg-6 mb-4 mb-lg-0" data-aos="fade-right">
              <img
                src={companyImg}
                alt="Futuretech Dynamics"
                className="img-fluid rounded shadow"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Products Section */}
      <section id="services" className="services-section py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <h2 className="display-5 fw-bold mb-4">
              Our <span className="text-primary">Core Products</span>
            </h2>
            <p className="section-subtitle lead text-muted">
              Designed and manufactured with world-class standards
            </p>
          </div>

          <div className="row g-4">
            {servicesData.map((service, idx) => (
              <div
                className="col-12 col-md-6 col-lg-4"
                key={idx}
                data-aos="zoom-in"
              >
                <div className="service-card h-100 p-4 text-center bg-white shadow rounded-4">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="service-img rounded mb-4"
                    loading="lazy"
                  />
                  <h4 className="service-title mb-3">{service.title}</h4>
                  <p className="service-description text-muted">
                    {service.description}
                  </p>
                  <Link
                    to={service.path}
                    className="btn btn-outline-primary btn-sm mt-3 rounded-pill"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5 bg-light text-center">
        <div className="container">
          <h2 className="display-5 fw-bold mb-3">
            Let’s Build the Future of Mobility Together
          </h2>
          <div className="cta-underline"></div>
          <p className="lead text-muted mx-auto mb-4">
            Partner with Futuretech Dynamics to shape innovative solutions in
            automotive electronics, wireless connectivity, and intelligent
            systems.
          </p>
          <Link
            to="/contact"
            className="btn btn-primary btn-lg rounded-pill px-5 py-3"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
