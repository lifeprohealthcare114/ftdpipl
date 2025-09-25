import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Radio,
  Wifi,
  Cpu,
  Car,
  Radar,
  Factory,
  Drone,
  Plus,
  Minus,
  CheckCircle,
} from "lucide-react";

import "../style/Technology.css";

// Images (same as your project structure)
import RFImage from "../assets/rf.png";
import WirelessImage from "../assets/products/wireless.png";
import ElectronicsImage from "../assets/electronics.png";
import ADASImage from "../assets/products/adas.jpeg";
import SensorsImage from "../assets/sensors.jpeg";
import ManufacturingImage from "../assets/manufacturing.webp";
import MobilityImage from "../assets/mobility.webp";

const technologies = [
  {
    key: "rf",
    title: "RF & Antenna Technology",
    icon: <Radio size={20} />,
    description: [
      { title: "Multi-Band Antennas", text: "Shark Fin antenna designs combine FM, LTE, GPS, and Wi-Fi in one housing." },
      { title: "RF Optimization", text: "Matching circuits and amplifiers achieve superior VSWR values and high gain." },
      { title: "Custom Development", text: "In-house antenna design tailored for automotive, defense, and consumer use." },
      { title: "Reliability", text: "Weather-resistant and precisely manufactured for long-lasting performance." },
      { title: "Innovation", text: "From cars to drones, RF expertise ensures stronger signals and better connectivity." }
    ],
    image: RFImage,
  },
  {
    key: "wireless",
    title: "Wireless Communication Systems",
    icon: <Wifi size={20} />,
    description: [
      { title: "Seamless Connectivity", text: "BLE + Wi-Fi solutions for Apple CarPlay & Android Auto." },
      { title: "Telematics & GPS", text: "GNSS modules enable accurate navigation and vehicle tracking." },
      { title: "Keyless Entry", text: "Secure RF modules with rolling code encryption." },
      { title: "Wireless Charging", text: "Qi-certified 15W charging pads for devices and EVs." },
      { title: "Made in India", text: "Indigenized solutions reduce import dependency and lower cost." }
    ],
    image: WirelessImage,
  },
  {
    key: "electronics",
    title: "Automotive Electronics & Embedded Systems",
    icon: <Cpu size={20} />,
    description: [
      { title: "Embedded Hardware", text: "Custom PCBs, amplifiers, and RF circuits built for efficiency." },
      { title: "ECU Integration", text: "Seamless communication with CAN-bus and vehicle control units." },
      { title: "Signal Processing", text: "Noise suppression and gain control for better cabin experience." },
      { title: "Automotive Quality", text: "Rugged, reliable, and compliant with standards." },
      { title: "Smart Power", text: "Low power consumption with optimal performance." }
    ],
    image: ElectronicsImage,
  },
  {
    key: "adas",
    title: "Advanced Driver Assistance Systems (ADAS)",
    icon: <Car size={20} />,
    description: [
      { title: "Adaptive Cruise Control", text: "Keeps safe distance and speed automatically." },
      { title: "Lane Assist", text: "Keeps drivers aligned and alerts on deviation." },
      { title: "Emergency Braking", text: "Prevents collisions with rapid automatic braking." },
      { title: "Blind Spot & Parking", text: "Improves awareness and safety at all times." },
      { title: "Sensor Fusion", text: "Integrating Cameras, LiDAR, Radar, and GPS." },
      { title: "Driver Monitoring", text: "AI-powered safety to reduce fatigue and enhance awareness." }
    ],
    image: ADASImage,
  },
  {
    key: "sensors",
    title: "Sensors & Smart Modules",
    icon: <Radar size={20} />,
    description: [
      { title: "TPMS", text: "Real-time tyre pressure monitoring for safety and efficiency." },
      { title: "Ultrasonic Sensors", text: "Precision detection for parking and maneuvers." },
      { title: "Vehicle Telemetry", text: "Collects data for predictive maintenance." },
      { title: "Environmental Sensing", text: "Detects road conditions to support ADAS." },
      { title: "Custom Integration", text: "Works seamlessly with ECUs or independently." }
    ],
    image: SensorsImage,
  },
  {
    key: "manufacturing",
    title: "Smart Manufacturing & Customization",
    icon: <Factory size={20} />,
    description: [
      { title: "Injection Molding", text: "High-precision parts for robust performance." },
      { title: "Prototyping", text: "From concept to product in record time." },
      { title: "Custom OEM Modules", text: "Designed for unique automaker requirements." },
      { title: "Automated Assembly", text: "Consistency, scalability, and quality ensured." },
      { title: "Made in India", text: "Localized supply chains reduce costs and improve speed." }
    ],
    image: ManufacturingImage,
  },
  {
    key: "mobility",
    title: "Next-Gen Mobility & Dual-Use Tech",
    icon: <Drone size={20} />,
    description: [
      { title: "Drone Platforms", text: "Applications in agriculture, automotive, and defense." },
      { title: "EV Integration", text: "Wireless charging, telematics, and battery monitoring." },
      { title: "Defense Reliability", text: "Technology trusted by IAF, DRDO, ISRO, and HAL." },
      { title: "AI & Connectivity", text: "Real-time streaming, automation, and mission-critical ops." },
      { title: "Dual-Use Advantage", text: "Defense-grade tech adapted for automotive and commercial use." }
    ],
    image: MobilityImage,
  },
];

const Technology = () => {
  const [activeKey, setActiveKey] = useState(technologies[0].key);
  const active = technologies.find((t) => t.key === activeKey);

  return (
    <div className="technology-page">

      {/* HERO SECTION */}
<section className="tech-hero">
  <div className="tech-hero-content">
    <h1>
      <span className="display-5 fw-bold mb-4">Explore Our </span>
      <span className="text-primary">Technology Expertise</span>
    </h1>
    <p>
      Driving innovation across RF, wireless systems, automotive electronics,
      ADAS, sensors, smart manufacturing, and next-gen mobility solutions.
    </p>
  </div>
</section>




      {/* MAIN TECHNOLOGY MODAL */}
      <div className="tech-modal">
        <div className="tech-inner">
          {/* LEFT: Pills + Bubble */}
          <aside className="tech-left">
            <div className="pill-list">
              {technologies.map((tech) => {
                const isActive = tech.key === activeKey;
                return (
                  <button
                    key={tech.key}
                    type="button"
                    className={`pill ${isActive ? "active" : ""}`}
                    onClick={() => setActiveKey(tech.key)}
                  >
                    <div className="pill-left">
                      <span className="pill-icon">{tech.icon}</span>
                      <span className="pill-title">{tech.title}</span>
                    </div>
                    <div className="pill-action">
                      {isActive ? <Minus size={14} /> : <Plus size={14} />}
                    </div>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={active.key + "-bubble"}
              className="tech-bubble"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              {active.description[0] && (
                <>
                  <div className="bubble-title">
                    <strong>{active.description[0].title}.</strong>
                  </div>
                  <div className="bubble-text">{active.description[0].text}</div>
                </>
              )}
            </motion.div>

            <div className="sidebar-controls">
              <button
                className="small-circle"
                onClick={() => {
                  const idx = technologies.findIndex((t) => t.key === activeKey);
                  const prev =
                    technologies[(idx - 1 + technologies.length) % technologies.length];
                  setActiveKey(prev.key);
                }}
              >
                ▲
              </button>
              <button
                className="small-circle"
                onClick={() => {
                  const idx = technologies.findIndex((t) => t.key === activeKey);
                  const next = technologies[(idx + 1) % technologies.length];
                  setActiveKey(next.key);
                }}
              >
                ▼
              </button>
            </div>
          </aside>

          {/* RIGHT: Large image + content */}
          <main className="tech-right">
            <motion.div
              key={active.key + "-image"}
              className="image-wrap"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <img src={active.image} alt={active.title} className="tech-large-image" />
            </motion.div>

            <motion.div
              key={active.key + "-card"}
              className="tech-details-card"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              <h3 className="tech-title">{active.title}</h3>
              <ul className="tech-bullets">
                {active.description.map((d, i) => (
                  <li key={i} className="tech-bullet">
                    <CheckCircle size={16} className="bullet-icon" />
                    <div className="bullet-text">
                      <strong>{d.title}:</strong> {d.text}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Technology;