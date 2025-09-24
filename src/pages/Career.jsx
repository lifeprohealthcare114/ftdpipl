import React, { useState } from "react";
import "../style/Career.css";

// Sample positions
const positions = [
  {
    title: "RF Design Engineer",
    department: "Engineering",
    location: "Bangalore, India",
    description: "Design and develop RF modules for automotive and aerospace applications.",
    iconClass: "icon-rf",
  },
  {
    title: "Software Engineer - Embedded Systems",
    department: "Engineering",
    location: "Bangalore, India",
    description: "Develop embedded software for ADAS, telematics, and IoT modules.",
    iconClass: "icon-software",
  },
  {
    title: "Sales & Business Development Manager",
    department: "Sales",
    location: "Mumbai, India",
    description: "Drive sales growth and manage key client accounts in automotive and industrial sectors.",
    iconClass: "icon-sales",
  },
  {
    title: "Quality Assurance Engineer",
    department: "QA",
    location: "Bangalore, India",
    description: "Ensure products meet industry standards and customer requirements through rigorous testing.",
    iconClass: "icon-qa",
  },
];

const whyWorkWithUs = [
  {
    title: "Innovative Projects",
    description: "Work on cutting-edge RF, ADAS, and aerospace solutions impacting multiple industries.",
  },
  {
    title: "Growth Opportunities",
    description: "Continuous learning, mentorship, and career growth in a technology-driven environment.",
  },
  {
    title: "Collaborative Culture",
    description: "Work with passionate engineers and professionals in a supportive, team-oriented environment.",
  },
];

const Career = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", resume: null, message: "" });
  const [toast, setToast] = useState({ visible: false, type: "success", message: "" });
  const [errors, setErrors] = useState({});
  const [uploadProgress, setUploadProgress] = useState(0);

  const openModal = (job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
    setFormData({ name: "", email: "", resume: null, message: "" });
    setErrors({});
    setUploadProgress(0);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
    setErrors({});
    setUploadProgress(0);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") setFormData({ ...formData, resume: files[0] });
    else setFormData({ ...formData, [name]: value });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) setFormData({ ...formData, resume: file });
  };

  const handleDragOver = (e) => e.preventDefault();

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";
    if (!formData.resume) newErrors.resume = "Resume is required";
    else if (!["application/pdf","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(formData.resume.type)) newErrors.resume = "Invalid file type";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Upload with progress using XMLHttpRequest
    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("message", formData.message);
    payload.append("resume", formData.resume);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "https://your-backend-api.com/apply", true);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        const percentComplete = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(percentComplete);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        setToast({ visible: true, type: "success", message: "Application submitted successfully!" });
        closeModal();
      } else {
        setToast({ visible: true, type: "error", message: "Error submitting application. Try again later." });
      }
      setTimeout(() => setToast({ ...toast, visible: false }), 5000);
    };

    xhr.onerror = () => {
      setToast({ visible: true, type: "error", message: "Network error. Try again later." });
      setTimeout(() => setToast({ ...toast, visible: false }), 5000);
    };

    xhr.send(payload);
  };

  return (
    <div className="career-page">
      {/* Hero Section */}
      <section className="career-hero text-center py-5">
        <h1 className="hero-title">Join Our Team</h1>
        <p className="hero-subtitle">
          Build your career with us and work on innovative solutions across Automotive, Aerospace, and IoT.
        </p>
      </section>

      {/* Open Positions */}
      <section className="positions container py-5">
        <h2 className="section-title text-center mb-4">Open Positions</h2>
        <div className="position-cards">
          {positions.map((pos, index) => (
            <div key={index} className="position-card">
              <div className={`job-icon ${pos.iconClass}`}></div>
              <h4>{pos.title}</h4>
              <p className="department">{pos.department} | {pos.location}</p>
              <p className="description">{pos.description}</p>
              <button className="apply-btn" onClick={() => openModal(pos)}>Apply Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="why-work-with-us py-5 text-center">
        <h2 className="section-title">Why Work With Us?</h2>
        <div className="why-cards container">
          {whyWorkWithUs.map((item, index) => (
            <div key={index} className="why-card">
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modal Form */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Apply for {selectedJob.title}</h3>
            <form onSubmit={handleSubmit}>
              <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} />
              {errors.name && <p className="error">{errors.name}</p>}

              <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} />
              {errors.email && <p className="error">{errors.email}</p>}

              {/* Drag-and-drop Resume */}
              <div className="drop-zone" onDrop={handleDrop} onDragOver={handleDragOver}>
                {formData.resume ? formData.resume.name : "Drag & drop your resume here or click to select"}
                <input type="file" name="resume" onChange={handleChange} />
              </div>
              {errors.resume && <p className="error">{errors.resume}</p>}

              {formData.resume && (
                <div className="progress-bar">
                  <div className="progress" style={{ width: `${uploadProgress}%` }}></div>
                </div>
              )}

              <textarea name="message" placeholder="Message" rows="4" value={formData.message} onChange={handleChange}></textarea>
              <div className="modal-buttons">
                <button type="submit" className="submit-btn">Submit</button>
                <button type="button" className="cancel-btn" onClick={closeModal}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast.visible && (
        <div className={`toast ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default Career;
