import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Contact.css";
import logo from "../assets/skline.png.jpeg";

const Contact = () => {
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formsubmit.co/ajax/ skylinkbroadband1150@gmail.com", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success === "true") {
        toast.success("✅ Message sent successfully!", { position: "top-center" });
        form.reset(); // clear fields
      } else {
        toast.error("❌ Something went wrong. Please try again.", { position: "top-center" });
      }
    } catch (error) {
      toast.error("⚠️ Network error. Please check your connection.", { position: "top-center" });
    }
  };

  return (
    <div className="contact-page">
      <ToastContainer autoClose={2500} hideProgressBar />

      {/* Header */}
      <div className="contact-header">
        <img src={logo} alt="Skylink Broadband Logo" className="contact-logo" />
        <h1>Contact Us</h1>
        <p>We’d love to hear from you! Fill out the form or visit our office below.</p>
      </div>

      <div className="contact-grid">
        {/* Left Side - Form */}
        <div className="contact-left">
          <form className="contact-form" onSubmit={handleSubmit}>
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" placeholder="Your Name" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" placeholder="Your Email" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Your Message"
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-btn">
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side - Address + Map */}
        <div className="contact-right">
          <h3>Our Office</h3>
          <p><strong>Skylink Broadband</strong></p>
          <p>
            <FaMapMarkerAlt className="contact-icon" /> DP Rd, Shram Safaly Cooperative Society,
            Jadhav Wadi, Moshi, Pimpri-Chinchwad, Maharashtra 412105
          </p>
          <p>
            <FaPhoneAlt className="contact-icon" /> +91 8483878812
          </p>
          <p>
            <FaEnvelope className="contact-icon" /> skylinkbroadband1150@gmail.com
          </p>

          <div className="map-container">
            <iframe
              title="Skylink Broadband Location"
              src="https://www.google.com/maps?q=DP+Rd,+Shram+Safaly+Cooperative+Society,+Jadhav+Wadi,+Moshi,+Pimpri-Chinchwad,+Maharashtra+412105&output=embed"
              width="100%"
              height="300"
              frameBorder="0"
              style={{ border: "1px solid #ccc", borderRadius: "8px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
