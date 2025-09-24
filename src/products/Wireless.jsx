import React from "react";
import {
  Wifi,
  Bluetooth,
  Smartphone,
  BatteryCharging,
  Cpu,
  MapPin,
  Download,
  Shield,
} from "lucide-react";
import "../style/WirelessComponents.css";

const WirelessComponents = () => {
  const features = [
    { icon: Wifi, label: "Wireless Apple CarPlay & Android Auto" },
    { icon: Bluetooth, label: "Bluetooth Low Energy (BLE)" },
    { icon: Smartphone, label: "Seamless Media & Navigation" },
    { icon: BatteryCharging, label: "Qi-Certified Wireless Charging" },
    { icon: Cpu, label: "Custom Hardware & Circuits" },
    { icon: MapPin, label: "High-Precision GPS" },
    { icon: Shield, label: "Vehicle Telemetry & Geo-Fencing" },
  ];

  const components = [
    {
      icon: Wifi,
      title: "BLE/Wi-Fi Modems",
      description:
        "Enables Wireless Apple CarPlay and Android Auto integration in vehicles using BLE for pairing and Wi-Fi for high-speed data transfer.",
      list: [
        "Seamless navigation, media, and voice control",
        "Compact, automotive-grade design",
        "Custom RF interface solutions for OEMs",
      ],
    },
    {
      icon: BatteryCharging,
      title: "Wireless Charging Components",
      description:
        "Qi-certified wireless charging pads supporting smartphones, AirPods, and smartwatches, engineered for automotive and consumer electronics.",
      list: [
        "High power output up to 15W fast charging",
        "Multi-device compatibility",
        "Custom hardware design for coils and circuits",
        "Made in India",
      ],
    },
    {
      icon: MapPin,
      title: "Telematics & GPS Module",
      description:
        "High-precision multi-band GNSS receivers for smart route planning, real-time tracking, and predictive maintenance.",
      list: [
        "Vehicle telemetry and diagnostics",
        "Geo-fencing alerts for safety",
        "Built for Indian terrain & OEM integration",
      ],
    },
  ];

  return (
    <div className="wireless-page container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="display-4 text-primary fw-bold">
          Wireless Automotive Components
        </h1>
        <p className="text-secondary mx-auto" style={{ maxWidth: "800px" }}>
          RF Microtech Electronics (RFME) provides advanced wireless solutions for modern
          vehicles, including BLE/Wi-Fi modems for Apple CarPlay & Android Auto, Qi-certified
          wireless charging pads, GPS modules, and telemetry systems. Fully Made in India,
          our solutions integrate seamlessly with automotive platforms.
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
            <div key={idx} className="col-md-4">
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
          href="/brochures/Wireless Charging & BLE Wi-Fi Modems Brochure.pdf"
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

export default WirelessComponents;
