import React, { useEffect } from "react";
import "../style/About.css";
import HeroImage from "../assets/hero1.png";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const coreValues = [
    { icon: "bi-lightning-charge", title: "Innovation", description: "Shaping future mobility with advanced RF, electronics, and automotive technologies." },
    { icon: "bi-award", title: "Excellence", description: "Delivering superior quality and reliability through precision engineering." },
    { icon: "bi-people", title: "Collaboration", description: "Partnering with OEMs and clients to co-create next-gen solutions." },
    { icon: "bi-shield-check", title: "Integrity", description: "Transparent and ethical practices building trust with every interaction." }
  ];

  const whyChoose = [
    { icon: "bi-geo-alt", title: "Made in India", description: "100% indigenous development and manufacturing supporting technological self-reliance." },
    { icon: "bi-tools", title: "Cutting-edge Testing", description: "State-of-the-art facilities with capabilities up to 110 GHz for high-quality assurance." },
    { icon: "bi-people-fill", title: "Expert Team", description: "Highly skilled engineers and researchers with deep expertise in RF and microwave technologies." }
  ];

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section 
        className="about-hero py-5"
        style={{
          backgroundImage: `url(${HeroImage})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat"
        }}
      >
        <div className="hero-overlay"></div>
        <div className="container py-5">
          <div className="row align-items-center min-vh-75">
            <div className="col-lg-6 text-white hero-text">
              <h1 className="display-3 fw-bold mb-4 hero-title-gradient">
                About <span className="text-primary">Futuretech Dynamics</span>
              </h1>
              <p className="lead mb-4 opacity-90">
                Futuretech Dynamics is a cutting-edge division dedicated to enabling the future of mobility. Positioned at the intersection of technology and automotive evolution, we deliver advanced solutions in smart electronics, connectivity, and mechatronic systems — catering to the fast-evolving demands of the automotive and EV markets.
              </p>
              <ul className="list-unstyled hero-features">
                <li><i className="bi bi-geo-alt-fill me-2"></i>Vadodara, Gujarat, India</li>
                <li><i className="bi bi-calendar3 me-2"></i>Established 2025</li>
                {/* <li><i className="bi bi-award-fill me-2"></i>ISO 9001:2015 Certified</li> */}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision py-5 bg-light">
        <div className="container">
          <div className="row g-5 text-center text-lg-start">
            <div className="col-lg-6" data-aos="fade-up">
              <div className="card shadow-sm border-0 rounded p-4">
                <i className="bi bi-bullseye display-1 text-primary mb-3"></i>
                <h2 className="fw-bold mb-3">Our Mission</h2>
                <p className="text-muted">
                  To enhance automotive comfort and safety through innovative RF, smart electronics, and connected mobility solutions — ensuring every journey is secure, seamless, and enjoyable.
                </p>
              </div>
            </div>
            <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
              <div className="card shadow-sm border-0 rounded p-4">
                <i className="bi bi-eye display-1 text-primary mb-3"></i>
                <h2 className="fw-bold mb-3">Our Vision</h2>
                <p className="text-muted">
                  To be the global leader in automotive technology solutions, recognized for creating safe, comfortable, and intelligent mobility experiences for every driver and passenger.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="core-values py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold">Our <span className="text-primary">Core Values</span></h2>
            <p className="lead text-muted">Principles guiding our innovation and excellence</p>
          </div>
          <div className="row g-4">
            {coreValues.map((value, idx) => (
              <div key={idx} className="col-lg-3 col-md-6" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="value-card text-center p-4 shadow-sm rounded">
                  <i className={`bi ${value.icon} display-3 text-primary mb-3`}></i>
                  <h5 className="fw-bold">{value.title}</h5>
                  <p className="text-muted">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose py-5 bg-light">
        <div className="container text-center">
          <h2 className="display-4 fw-bold mb-4">Why Choose <span className="text-primary">Futuretech Dynamics?</span></h2>
          <p className="lead mb-5 text-muted">What sets us apart in RF and automotive technology</p>
          <div className="row g-4">
            {whyChoose.map((item, idx) => (
              <div key={idx} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="choose-card p-4 shadow-sm rounded text-center">
                  <i className={`bi ${item.icon} display-3 text-primary mb-3`}></i>
                  <h5 className="fw-bold">{item.title}</h5>
                  <p className="text-muted">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
