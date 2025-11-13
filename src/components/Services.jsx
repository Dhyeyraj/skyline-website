import React from "react";
import {
  FaUsers,
  FaHeadset,
  FaCreditCard,
  FaTachometerAlt,
  FaWifi,
  FaCloud,
  FaMobileAlt,
  FaNetworkWired,
} from "react-icons/fa";
import serviceImg from "../assets/skl.png.jpeg"; // your provided image
import "./Services.css";

const Services = () => {
  const serviceList = [
    {
      icon: <FaWifi />,
      title: "High-Speed Internet",
      desc: "Experience ultra-fast connectivity with speeds up to 1 Gbps for all your needs.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Access",
      desc: "Seamless cloud solutions for your business, backed by secure infrastructure.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Connectivity",
      desc: "Stay connected on the go with our advanced mobile data packages.",
    },
    {
      icon: <FaNetworkWired />,
      title: "Network Solutions",
      desc: "Custom network design and support for residential and enterprise clients.",
    },
  ];

  return (
    <>
      {/* --- Mission Section --- */}
      <section className="mission-section">
        <div className="mission-container">
          {/* Left Side */}
          <div className="mission-text">
            <h1 className="mission-heading">
              Mission Is To Bring All The Power Of Every Business.
            </h1>
            <p className="mission-description">
              At Skylink Broadband, our mission is to empower homes and businesses
              with reliable, lightning-fast internet and unmatched service quality.
            </p>
            <button className="mission-button">View Services</button>
          </div>

          {/* Right Side: Feature Cards */}
          <div className="mission-features">
            <div className="feature-card">
              <FaUsers className="feature-icon" />
              <h3>Perfect in Coverage</h3>
            </div>

            <div className="feature-card">
              <FaHeadset className="feature-icon" />
              <h3>Live Call Support</h3>
            </div>

            <div className="feature-card">
              <FaCreditCard className="feature-icon" />
              <h3>Secured Payment</h3>
            </div>

            <div className="feature-card">
              <FaTachometerAlt className="feature-icon" />
              <h3>1 Gbps Data Rate</h3>
            </div>
          </div>
        </div>
      </section>

      {/* --- Services Section --- */}
      <section className="services-section">
        <div className="services-container">
          {/* Left Side: Image */}
          <div className="services-image-wrapper">
            <img
              src={serviceImg}
              alt="Our Services"
              className="services-image"
            />
            <div className="image-glow"></div>
          </div>

          {/* Right Side: Services Cards */}
          <div className="services-content">
            <h2 className="services-title">Our Services</h2>
            <p className="services-subtitle">
              Reliable broadband and digital solutions designed for you.
            </p>

            <div className="services-grid">
              {serviceList.map((service, index) => (
                <div className="service-card" key={index}>
                  <div className="service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
