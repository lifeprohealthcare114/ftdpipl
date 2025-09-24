import React from "react";
import {
  Thermometer,
  Key,
  Lock,
  Unlock,
  Shield,
  Activity,
  Download,
} from "lucide-react"; // Correct icon names
import "../style/TPMSKeyless.css";

const TPMSKeyless = () => {
  const features = [
    { icon: Activity, label: "Tyre Pressure Monitoring" }, // Tire placeholder
    { icon: Thermometer, label: "Temperature & Safety Alerts" },
    { icon: Shield, label: "Automotive-Grade Reliability" },
    { icon: Lock, label: "Keyless Entry System" },
    { icon: Unlock, label: "Remote Lock/Unlock & Push-Button Start" },
    { icon: Key, label: "Encrypted RF Security" },
  ];

  const components = [
    {
      icon: Activity,
      title: "Tyre Pressure Monitoring System (TPMS)",
      description:
        "Monitors real-time tyre pressure and temperature to enhance safety, fuel efficiency, and tyre life.",
      list: [
        "Direct TPMS with sensors inside tyres",
        "Indirect TPMS using ABS/ECU data",
        "Works with existing ECUs or independent display module",
        "Completely Made in India",
      ],
    },
    {
      icon: Lock,
      title: "Keyless Entry System",
      description:
        "Allows remote lock/unlock and push-button start based on key proximity, enhancing convenience and security.",
      list: [
        "Secure RF transceiver modules",
        "Rolling code encryption resists cloning or signal hijacking",
        "Compatible with existing ECUs or independent kit",
        "Indigenously developed and cost-effective",
      ],
    },
  ];

  return (
    <div className="tpms-page container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="display-4 text-primary fw-bold">
          TPMS & Keyless Entry Systems
        </h1>
        <p className="text-secondary mx-auto" style={{ maxWidth: "800px" }}>
          FutureTech Dynamics offers advanced Tyre Pressure Monitoring Systems (TPMS)
          and Keyless Entry Systems, fully Made in India. Enhance vehicle safety, efficiency,
          and user convenience with our automotive-grade wireless solutions.
        </p>
      </div>

      {/* Key Features */}
      <section className="mb-5">
        <h2 className="text-center text-primary mb-4">Key Features</h2>
        <div className="row g-3">
          {features.map((feature, idx) => (
            <div key={idx} className="col-6 col-md-4">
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

      {/* Download Brochure */}
      <div className="text-center mt-4">
        <a
          href="/brochures/Keyless Entry System & Tyre Pressure Monitoring Brochure.pdf"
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

export default TPMSKeyless;
