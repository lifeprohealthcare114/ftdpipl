import React from "react";
import "../style/MediaDownload.css";

// Media items
const mediaItems = [
  {
    title: "Company in Automotive Expo 2025",
    date: "Sep 10, 2025",
    description: "Showcased our latest ADAS and RF modules in the Automotive Expo 2025.",
    type: "news",
    link: "https://example.com/demo-automotive-expo",
  },
  {
    title: "Press Release: New Drone Solutions",
    date: "Aug 22, 2025",
    description: "Announcing our advanced drone & UAV modules for agriculture and industrial inspection.",
    type: "press",
    link: "https://example.com/demo-drone-press",
  },
  {
    title: "Event: Industry Tech Webinar",
    date: "Jul 15, 2025",
    description: "Participated in a live webinar discussing automotive RF and ADAS technologies.",
    type: "event",
    link: "https://example.com/demo-webinar",
  },
];

// Product brochures
const downloadItems = [
  { 
    title: "Shark Fin Antenna Brochure", 
    fileType: "PDF", 
    link: "/brochures/Shark Fin Antenna Brochure.pdf",
    class: "sharkfin" 
  },
  { 
    title: "ADAS Module Brochure", 
    fileType: "PDF", 
    link: "/brochures/ADAS L3 & L4 Brochure.pdf",
    class: "adas" 
  },
  { 
    title: "Wireless Components Brochure", 
    fileType: "PDF", 
    link: "/brochures/Wireless Charging & BLE Wi-Fi Modems Brochure.pdf",
    class: "wireless" 
  },
  { 
    title: "TPMS & Keyless Entry Brochure", 
    fileType: "PDF", 
    link: "/brochures/Keyless Entry System & Tyre Pressure Monitoring Brochure.pdf",
    class: "tpms" 
  },
//   { 
//     title: "Drone Solutions Brochure", 
//     fileType: "PDF", 
//     link: "/brochures/drone-solution-brochure.pdf",
//     class: "drone" 
//   },
];

const MediaDownload = () => {
  return (
    <div className="media-download-page">
      {/* Hero Section */}
      <section className="media-hero text-center py-5">
        <h1 className="hero-title">Media & Downloads</h1>
        <p className="hero-subtitle">
          Explore our latest news, press releases, events, and downloadable product brochures.
        </p>
      </section>

      {/* Media Section */}
      <section className="media-section container py-5">
        <h2 className="section-title text-center mb-4">Latest Media</h2>
        <div className="media-cards">
          {mediaItems.map((item, index) => (
            <div key={index} className="media-card">
              <div className={`media-type ${item.type}`}>{item.type.toUpperCase()}</div>
              <h4>{item.title}</h4>
              <p className="date">{item.date}</p>
              <p className="description">{item.description}</p>
              <a href={item.link} className="view-btn" target="_blank" rel="noopener noreferrer">
                View Details
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Downloads Section */}
      <section className="download-section container py-5">
        <h2 className="section-title text-center mb-4">Product Brochures</h2>
        <div className="download-cards row g-4">
          {downloadItems.map((item, index) => (
            <div key={index} className={`download-card col-md-4 p-4 rounded shadow-sm text-center ${item.class}`}>
              <div className="brochure-icon">📄</div>
              <h4>{item.title}</h4>
              <p className="file-type">{item.fileType}</p>
              <a href={item.link} className="btn download-btn" download>
                Download
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MediaDownload;
