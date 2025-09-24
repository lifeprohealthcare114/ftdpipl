import React from "react";
import {
  Car,
  Camera,
  Radar,
  Eye,
  Wifi,
  Download,
  AlertTriangle,
  Monitor,
  Crosshair,
} from "lucide-react";
import "../style/ADAS.css";

const ADASProduct = () => {
  const features = [
    { icon: Car, label: "Adaptive Cruise Control" },
    { icon: AlertTriangle, label: "Lane Departure Warning" },
    { icon: Crosshair, label: "Automatic Emergency Braking" },
    { icon: Eye, label: "Blind Spot Detection" },
    { icon: Camera, label: "Traffic Sign Recognition" },
    { icon: Monitor, label: "Driver Monitoring" },
    { icon: Radar, label: "Forward Collision Warning" },
    { icon: Wifi, label: "Telemetry & V2X" },
  ];

  const components = [
    {
      icon: Camera,
      title: "Cameras",
      description:
        "Essential for visual recognition: lanes, traffic signs, vehicles, pedestrians, and blind spots.",
      list: [
        "Front-facing for ACC & collision avoidance",
        "Rear & surround-view for parking",
        "Driver monitoring & night vision cameras",
      ],
    },
    {
      icon: Radar,
      title: "LiDAR",
      description:
        "Provides 3D maps with centimeter-level accuracy for advanced automation.",
      list: [
        "Obstacle & pedestrian detection",
        "Lane mapping & collision avoidance",
        "360° coverage in all weather conditions",
      ],
    },
    {
      icon: Radar,
      title: "RADAR",
      description:
        "Detects objects up to 300m using 24 GHz & 77-79 GHz bands with high precision.",
      list: [
        "Adaptive cruise control",
        "Blind spot monitoring",
        "Traffic & collision assistance",
      ],
    },
    {
      icon: Crosshair,
      title: "Ultrasonic Sensors",
      description:
        "Perfect for short-range detection (0.2–5m), especially in low-speed maneuvers.",
      list: [
        "Parking assistance",
        "Rear cross-traffic alerts",
        "Autonomous parking systems",
      ],
    },
  ];

  const capabilities = [
    "In-house RADAR & electronics design (up to 110 GHz)",
    "Telemetry ecosystem for real-time V2V & V2I",
    "Custom automation algorithms for decision-making",
    "Modular, upgradable designs",
    "Customizable ADAS development for L3 & L4",
    "Retrofit solutions for existing vehicles",
    "Testing & validation in advanced labs",
    "Expert consulting & support",
  ];

  return (
    <div className="adas-page container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="display-4 text-primary fw-bold">
          Advanced Driver Assistive System (ADAS)
        </h1>
        <p className="text-secondary mx-auto" style={{ maxWidth: "800px" }}>
          ADAS revolutionizes driving by combining sensors, cameras, radar, and LiDAR to create
          smarter, safer vehicles. From adaptive cruise control to blind spot alerts and
          automatic emergency braking, ADAS enhances safety, boosts situational awareness,
          and lays the foundation for fully autonomous driving.
        </p>
      </div>

      {/* Key Features */}
      <section className="mb-5">
        <h2 className="text-center text-primary mb-4">Key Features of ADAS</h2>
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
        <h2 className="text-center text-primary mb-4">ADAS L3 & L4 Capabilities</h2>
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
          href="/brochures/ADAS L3 & L4 Brochure.pdf"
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

export default ADASProduct;
