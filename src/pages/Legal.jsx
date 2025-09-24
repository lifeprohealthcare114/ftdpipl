import React from "react";
import "../style/Legal.css";
import { jsPDF } from "jspdf";

const legalSections = [
  {
    id: "privacy",
    title: "Privacy Policy",
    content: `We value your privacy. This Privacy Policy explains how we collect, use, and protect your personal data when you interact with our products and services.`,
  },
  {
    id: "terms",
    title: "Terms & Conditions",
    content: `By accessing or using our services, you agree to these Terms and Conditions. Please read them carefully before using our platform.`,
  },
  {
    id: "cookies",
    title: "Cookie Policy",
    content: `We use cookies to enhance user experience, analyze site usage, and deliver personalized content. You can manage cookie preferences in your browser.`,
  },
  {
    id: "disclaimer",
    title: "Disclaimer",
    content: `All information on this website is provided in good faith. However, we make no warranty about its completeness, reliability, or accuracy.`,
  },
];

const Legal = () => {
  const generatePDF = (section) => {
    const doc = new jsPDF();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text(section.title, 20, 20);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(doc.splitTextToSize(section.content, 170), 20, 40);

    doc.save(`${section.title.replace(/\s+/g, "_")}.pdf`);
  };

  return (
    <div className="legal-page container py-5">
      <aside className="legal-sidebar">
        <h3>Contents</h3>
        <ul>
          {legalSections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ul>
      </aside>

      <main className="legal-content">
        <h1 className="page-title">Legal & Policies</h1>
        {legalSections.map((section) => (
          <section key={section.id} id={section.id} className="legal-section">
            <h2>{section.title}</h2>
            <p>{section.content}</p>
            <button
              className="download-btn"
              onClick={() => generatePDF(section)}
            >
              Download PDF
            </button>
          </section>
        ))}
      </main>
    </div>
  );
};

export default Legal;
