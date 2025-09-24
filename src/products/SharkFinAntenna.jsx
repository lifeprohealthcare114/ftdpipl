import React from "react";
import { Wifi, Monitor, Crosshair, AlertTriangle, Car, Download } from "lucide-react";
import "../style/ADAS.css"; // Using same CSS as ADAS for consistency

const SharkFinAntenna = () => {
  const features = [
    { icon: Wifi, label: "Multi-Band Connectivity (FM, GPS, LTE)" },
    { icon: Monitor, label: "Reliable Signal Reception" },
    { icon: Crosshair, label: "Precision Amplifiers" },
    { icon: AlertTriangle, label: "Robust Weather Resistance" },
    { icon: Car, label: "Aerodynamic Sleek Design" },
  ];

  const components = [
    {
      icon: Wifi,
      title: "FM Section",
      description: "Integrated FM antenna with amplifier for clear reception.",
      list: ["Enhanced signal clarity", "Noise suppression", "OEM compatibility"],
    },
    {
      icon: Monitor,
      title: "GPS Antenna",
      description: "High-precision GPS module with amplification for navigation systems.",
      list: ["Multi-band GNSS support", "Improved in-cabin connectivity", "Weather-resistant"],
    },
    {
      icon: Crosshair,
      title: "LTE Module",
      description: "Supports LTE bands with matching circuits for telematics & infotainment.",
      list: ["High-speed data transfer", "Stable telematics communication", "Compact design"],
    },
    {
      icon: AlertTriangle,
      title: "Housing & Build",
      description: "Injection-molded aerodynamic housing with die-cast insert for durability.",
      list: ["Lightweight yet strong", "Sleek finish", "OEM-ready design"],
    },
  ];

  const capabilities = [
    "Custom Designs: Tailored shapes & sizes for any requirement",
    "End-to-End Manufacturing with cutting-edge facilities",
    "Global Standards Compliance for superior performance",
    "Rapid Prototyping & Validation",
    "Rigorous Testing for durability and reliability",
    "Seamless Integration Support",
    "Expert Consultation for design optimization",
  ];

  return (
    <div className="adas-page container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="display-4 text-primary fw-bold">Shark Fin Antenna & Custom Manufacturing</h1>
        <p className="text-secondary mx-auto" style={{ maxWidth: "800px" }}>
          Sleek design with multi-band connectivity (FM, GPS, LTE) ensures reliable in-cabin signal reception 
          and superior automotive integration.
        </p>
      </div>

      {/* Key Features */}
      <section className="mb-5">
        <h2 className="text-center text-primary mb-4">Key Features</h2>
        <div className="row g-3">
          {features.map((feature, idx) => (
            <div key={idx} className="col-6 col-md-3">
              <div className="feature-card text-center p-3 rounded shadow-sm">
                <feature.icon className="feature-icon mb-2" />
                <p className="mb-0 fw-medium">{feature.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Components */}
      <section className="mb-5">
        <h2 className="text-center text-primary mb-4">Core Components</h2>
        <div className="row g-4">
          {components.map((comp, idx) => (
            <div key={idx} className="col-md-6">
              <div className="component-card p-3 rounded shadow-sm h-100">
                <h5 className="mb-2 d-flex align-items-center">
                  <comp.icon className="me-2 component-icon" /> {comp.title}
                </h5>
                <p className="text-secondary">{comp.description}</p>
                <ul className="text-secondary">
                  {comp.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities */}
      <section className="mb-5">
        <h2 className="text-center text-primary mb-4">Why Choose Us?</h2>
        <div className="row g-2">
          {capabilities.map((cap, idx) => (
            <div key={idx} className="col-md-6">
              <div className="capability d-flex align-items-start mb-2">
                <span className="text-primary fw-bold me-2">✔</span>
                <p className="mb-0 text-secondary">{cap}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Download Brochure */}
      <div className="text-center mt-4">
        <a
          href="/brochures/Shark Fin Antenna Brochure.pdf"
          className="btn btn-primary btn-lg shadow download-btn"
          download
        >
          <Download className="me-2" />
          Download Brochure
        </a>
      </div>
    </div>
  );
};

export default SharkFinAntenna;
