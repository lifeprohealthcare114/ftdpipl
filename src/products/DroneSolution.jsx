import React from "react";
import {
  MapPin,
  Zap,
  Cpu,
  Globe,
  Shield,
  Download,
  Activity,
} from "lucide-react";
import "../style/DroneSolution.css";

const DroneSolution = () => {
  const features = [
    { icon: MapPin, label: "Precision Field Mapping & Spraying" },
    { icon: Activity, label: "Automated Workflow Systems" },
    { icon: Zap, label: "Battery & Power Efficiency" },
    { icon: Cpu, label: "Crop-Specific Intelligence" },
    { icon: Globe, label: "Real-Time Data & Connectivity" },
    { icon: Shield, label: "Terrain-Adaptive Capability" },
    { icon: Activity, label: "Dual-Use Tech Foundation" },
  ];

  const components = [
    {
      icon: MapPin,
      title: "Agriculture Drone Solutions",
      description:
        "Enables precise field mapping, automated spraying, and integration with autonomous farm vehicles for optimized crop management.",
      list: [
        "Precision route planning",
        "Real-time telemetry & monitoring",
        "Smart treatment per crop type",
        "Energy-efficient battery systems",
      ],
    },
    {
      icon: Shield,
      title: "Defense & Tactical Drone Solutions",
      description:
        "Adaptable UAV platforms suitable for border surveillance, reconnaissance, and disaster response, leveraging dual-use technology.",
      list: [
        "Terrain-adaptive navigation",
        "Live monitoring & communication",
        "Automated mission workflows",
        "Dual-use technology platforms",
      ],
    },
  ];

  return (
    <div className="drone-page container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="display-4 text-primary fw-bold">
          Customised Drone Solutions (PFTD)
        </h1>
        <p className="text-secondary mx-auto" style={{ maxWidth: "800px" }}>
          FutureTech Dynamics delivers precision drone solutions for agriculture,
          automotive, and defense sectors. Our intelligent drones combine real-time
          data, automated workflows, and terrain-adaptive capabilities for advanced
          operational efficiency.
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
          href="/brochures/drone-solution-brochure.pdf"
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

export default DroneSolution;
