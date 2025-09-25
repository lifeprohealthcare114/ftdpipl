import React from "react";
import "../style/TargetSector.css";

// Images (replace with your project paths)
import AutomotiveImage from "../assets/sectors/automotive.png";
import UtilityImage from "../assets/sectors/utility.png";
import DroneImage from "../assets/sectors/drone.png";
import AerospaceImage from "../assets/sectors/aerospace.png";
import VehicleElectronicsImage from "../assets/sectors/vehicle-electronics.png";

const sectors = [
  {
    title: "Automotive",
    subtitle: "Passenger, Commercial & Two-Wheeler",
    description: [
      "Passenger Cars: Advanced RF & ADAS integration.",
      "Commercial Vehicles: Telematics and IoT-ready solutions.",
      "Two-Wheelers: Compact wireless communication modules.",
    ],
    image: AutomotiveImage,
  },
  {
    title: "Utility Vehicles",
    subtitle: "Mining, Earthmovers, and Specialty Vehicles",
    description: [
      "Heavy-duty RF and telemetry systems for mining operations.",
      "Earthmover communication and monitoring solutions.",
      "Customized utility solutions for industrial environments.",
    ],
    image: UtilityImage,
  },
  {
    title: "Drone & UAV",
    subtitle: "Agriculture and Commercial Applications",
    description: [
      "Agriculture drones for crop monitoring and spraying.",
      "Industrial UAVs for surveying and inspection.",
      "High-reliability RF modules for long-range communication.",
    ],
    image: DroneImage,
  },
  {
    title: "Aerospace & Defense",
    subtitle: "ISRO, DRDO & Navy Projects",
    description: [
      "Delivered battery-operated UHF Band Signal Source for low-frequency antenna testing (DRDO).",
      "RADAR part development for MiG-21 Aircraft (HAL).",
      "High-power RF components for ISRO & Navy applications.",
      "Routine RF test equipment and attenuators up to 50W.",
    ],
    image: AerospaceImage,
  },
  {
    title: "Vehicle Electronics",
    subtitle: "Wireless Charging & Automotive Components",
    description: [
      "Qi-Certified Wireless Charging pads (up to 15W, multi-device).",
      "BLE/Wi-Fi modems for Wireless Apple CarPlay & Android Auto.",
      "TPMS, GPS, Telematics Modules for connected vehicles.",
      "Keyless entry and body antenna integration for OEMs.",
      "ADAS components: Cameras, LiDAR, Radar, Ultrasonic sensors.",
    ],
    image: VehicleElectronicsImage,
  },
];

const whyChooseUs = [
  {
    title: "Custom Solutions",
    description:
      "Tailored RF and microwave solutions designed specifically for your industry requirements.",
    iconClass: "icon-custom",
  },
  {
    title: "Industry Expertise",
    description:
      "Deep understanding of sector-specific challenges and regulatory requirements.",
    iconClass: "icon-expertise",
  },
  {
    title: "Advanced Testing",
    description:
      "State-of-the-art testing facilities up to 110 GHz ensuring superior quality and performance.",
    iconClass: "icon-testing",
  },
  {
    title: "Global Reach",
    description:
      "Access to a global network of suppliers, manufacturers, and distributors.",
    iconClass: "icon-global",
  },
];

const TargetSector = () => {
  return (
    <div className="target-sector-page">
      {/* Hero Section */}
      <section className="sector-hero text-center py-5">
        <h1 className="display-4 fw-bold">Our <span className="text-primary">Target Sectors</span></h1>
        <p className="hero-subtitle">
          Innovative solutions for Automotive, Utility, Drone, Aerospace, and Vehicle Electronics.
        </p>
      </section>

      {/* Sector Sections */}
      <section className="sectors container py-5">
        {sectors.map((sector, index) => (
          <div
            key={index}
            className={`sector-card ${index % 2 === 0 ? "layout-left" : "layout-right"}`}
          >
            <div className="sector-image">
              <img src={sector.image} alt={sector.title} />
            </div>
            <div className="sector-content">
              <h2 className="sector-title">{sector.title}</h2>
              <h5 className="sector-subtitle">{sector.subtitle}</h5>
              <ul className="sector-list">
                {sector.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us py-5 text-center">
        <h2 className="why-title">Why Choose Us for Your Industry?</h2>
        <p className="why-subtitle">
          Industry-specific expertise backed by cutting-edge technology and proven solutions
        </p>

        <div className="why-cards container">
          {whyChooseUs.map((item, index) => (
            <div key={index} className="why-card">
              <div className={`why-icon ${item.iconClass}`}></div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default TargetSector;
