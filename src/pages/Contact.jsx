import React, { useState } from "react";
import { Form, Button, Row, Col, Alert } from "react-bootstrap";
import { motion } from "framer-motion";
import { MapPin, Mail, Phone } from "lucide-react";

import "../style/Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: integrate with email service or backend
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero text-center py-5">
        <motion.h1
          className="display-4 hero-title-gradient"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          📞 Contact Us
        </motion.h1>
        <motion.p
          className="lead text-secondary mt-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Have questions or want to collaborate? We’d love to hear from you.
        </motion.p>
      </section>

      {/* Contact Section */}
      <section className="contact-section container py-5">
        <Row className="g-5">
          {/* Contact Info */}
          <Col md={5}>
            <motion.div
              className="contact-info p-4 bg-white rounded shadow-sm"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="mb-4">Get in Touch</h3>
              <p>Reach out to us for inquiries, partnerships, or support.</p>

              <motion.ul
                className="list-unstyled contact-list mt-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.15 } }
                }}
              >
                {[
                  { icon: <MapPin size={20} className="me-2 text-primary" />, text: "Vadodara – 390001, Gujarat, INDIA" },
                  { icon: <Mail size={20} className="me-2 text-primary" />, text: "info@futuretechdynamics.in" },
                  { icon: <Phone size={20} className="me-2 text-primary" />, text: "+91 9173300247" },
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    className="mb-3"
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                    }}
                  >
                    {item.icon}
                    {item.text}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </Col>

          {/* Contact Form */}
          <Col md={7}>
            {submitted && (
              <Alert variant="success" onClose={() => setSubmitted(false)} dismissible>
                Thank you! Your message has been sent.
              </Alert>
            )}

            <Form className="contact-form p-4 bg-white rounded shadow-sm" onSubmit={handleSubmit}>
              <Row className="mb-3">
                {["name", "email"].map((field, i) => (
                  <Col md={6} key={field}>
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                    >
                      <Form.Group controlId={`form${field}`}>
                        <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                        <Form.Control
                          type={field === "email" ? "email" : "text"}
                          name={field}
                          placeholder={`Your ${field.charAt(0).toUpperCase() + field.slice(1)}`}
                          value={formData[field]}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </motion.div>
                  </Col>
                ))}
              </Row>

              {["subject"].map((field, i) => (
                <motion.div
                  key={field}
                  className="mb-3"
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 + 0.2 }}
                >
                  <Form.Group controlId={`form${field}`}>
                    <Form.Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Form.Label>
                    <Form.Control
                      type="text"
                      name={field}
                      placeholder="Subject"
                      value={formData[field]}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                </motion.div>
              ))}

              <motion.div
                className="mb-3"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Form.Group controlId="formMessage">
                  <Form.Label>Message</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    name="message"
                    placeholder="Write your message..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Button variant="primary" type="submit">
                  Send Message
                </Button>
              </motion.div>
            </Form>
          </Col>
        </Row>
      </section>

      {/* Google Map */}
      <section className="map-section mt-5">
        <div className="map-container rounded shadow-sm">
          <iframe
            title="Vadodara Office Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.289592411297!2d73.181404315048!3d22.30715878522195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8b0b5c72d9f%3A0x6c62d1d958e5a0a0!2sVadodara%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sin!4v1695529028934!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
