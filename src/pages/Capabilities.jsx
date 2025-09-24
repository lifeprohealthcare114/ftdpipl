import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../style/Capabilities.css';

const capabilities = {
  design: {
    title: 'Design & Development',
    services: [
      {
        name: 'Custom ADAS Development',
        description: 'Tailored Level 3 & 4 automation solutions with proprietary algorithms',
        features: ['V2V/V2I Communication', 'Custom Algorithms', 'Modular Design', 'Scalable Architecture']
      },
      {
        name: 'Antenna Design',
        description: 'Custom shark fin antennas with multi-band integration',
        features: ['AM/FM/GPS/LTE Integration', 'Custom Shapes & Sizes', 'Superior Performance', 'Global Standards']
      }
    ]
  },
  manufacturing: {
    title: 'Manufacturing & Production',
    services: [
      {
        name: 'End-to-End Manufacturing',
        description: 'Complete manufacturing solutions from prototype to production',
        features: ['Rapid Prototyping', 'Quality Control', 'Scalable Production', 'Cost Optimization']
      },
      {
        name: 'PCB Assembly',
        description: 'Advanced PCB manufacturing and assembly services',
        features: ['Surface Mount Technology', 'Through-Hole Assembly', 'Multi-layer PCBs', 'Quality Testing']
      }
    ]
  },
  testing: {
    title: 'Testing & Validation',
    services: [
      {
        name: 'RF Testing Lab',
        description: 'Comprehensive testing capabilities up to 110 GHz',
        features: ['Network Analysis', 'Spectrum Analysis', 'Power Measurements', 'EMI/EMC Testing']
      },
      {
        name: 'Environmental Testing',
        description: 'Rigorous environmental stress testing',
        features: ['Temperature Cycling', 'Humidity Testing', 'Vibration Testing', 'Shock Testing']
      }
    ]
  },
  integration: {
    title: 'Integration & Support',
    services: [
      {
        name: 'System Integration',
        description: 'Seamless integration with existing vehicle systems',
        features: ['ECU Integration', 'CAN Bus Support', 'OEM Compatibility', 'Custom Interfaces']
      },
      {
        name: 'Technical Support',
        description: 'Comprehensive post-deployment support and maintenance',
        features: ['24/7 Support', 'Remote Diagnostics', 'Software Updates', 'Training Programs']
      }
    ]
  }
};

const Capabilities = () => {
  const [activeCategory, setActiveCategory] = useState('design');

  return (
    <div className="capabilities-page">
      {/* Hero Section */}
      <section className="capabilities-hero">
        <div className="container text-center">
          <h1 className="hero-title display-3 fw-bold mb-3">
            Our <span className="text-primary">Core Capabilities</span>
          </h1>
          <p className="hero-subtitle lead text-muted">
            Explore our expertise across design, manufacturing, testing, and integration.
          </p>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="capabilities-tabs py-5">
        <div className="container">
          {/* Category Tabs */}
          <div className="tabs-nav text-center mb-5">
            {Object.keys(capabilities).map((key) => (
              <button
                key={key}
                className={`tab-btn ${activeCategory === key ? 'active' : ''}`}
                onClick={() => setActiveCategory(key)}
              >
                {capabilities[key].title}
              </button>
            ))}
          </div>

          {/* Service Cards */}
          <div className="row g-4">
            {capabilities[activeCategory].services.map((service, index) => (
              <motion.div
                key={index}
                className="col-lg-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="service-card h-100">
                  <h4 className="service-name mb-2">{service.name}</h4>
                  <p className="service-desc text-muted mb-3">{service.description}</p>
                  <ul className="features-list">
                    {service.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        className="feature-item"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                      >
                        <i className="bi bi-check-circle-fill text-primary me-2"></i>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  <button className="btn btn-outline-primary mt-3">Learn More</button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Capabilities;
