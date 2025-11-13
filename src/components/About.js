import React from "react";
import "./About.css";
import aboutImg from "../assets/sklplane.png.jpeg";
import { FaWifi, FaUsers, FaHeadset, FaRocket } from "react-icons/fa";

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-image">
          <img src={aboutImg} alt="About Skylink Broadband" />
        </div>

        <div className="about-text">
          <h2 className="about-heading">
            About <span>Skylink Broadband</span>
          </h2>
          <p className="about-description">
            Skylink Broadband is a leading Internet Service Provider dedicated to
            offering high-speed, reliable, and affordable broadband connections
            for homes and businesses.
          </p>
          <p className="about-description">
            Our mission is to make digital connectivity seamless, fast, and
            accessible to everyone.
          </p>
          <button className="about-button">Learn More</button>
        </div>
      </div>

      <div className="why-choose">
        <h3 className="choose-heading">Why Choose Us?</h3>
        <div className="choose-grid">
          <div className="choose-card">
            <FaWifi className="choose-icon" />
            <h4>Ultra-Fast Internet</h4>
            <p>Enjoy up to 1 Gbps speed with uninterrupted connectivity.</p>
          </div>

          <div className="choose-card">
            <FaUsers className="choose-icon" />
            <h4>Trusted by Thousands</h4>
            <p>Over 10,000+ satisfied customers rely on Skylink.</p>
          </div>

          <div className="choose-card">
            <FaHeadset className="choose-icon" />
            <h4>24/7 Support</h4>
            <p>Our team ensures smooth service anytime, anywhere.</p>
          </div>

          <div className="choose-card">
            <FaRocket className="choose-icon" />
            <h4>Reliable Uptime</h4>
            <p>Consistent internet with 99.9% uptime.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
