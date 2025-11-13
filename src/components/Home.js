import React from "react";
import {
  FaUsers,
  FaHeadset,
  FaCreditCard,
  FaTachometerAlt,
} from "react-icons/fa";
import heroImage from "../assets/sklHome.png.jpeg";
import heroImages from "../assets/sklplane.png.jpeg";
import "./Home.css";

export default function Home() {
  const plans = [
    {
      id: 1,
      title: "Single Package",
      description: "Only Broadband connection",
      price: "$20.00",
    },
    {
      id: 2,
      title: "Half Package",
      description: "Broadband & TV connection",
      price: "$25.00",
    },
    {
      id: 3,
      title: "Full Package",
      description: "TV, Broadband And Phone",
      price: "$29.00",
    },
  ];  const packageDetails = [
    {
      id: 1,
      features: [
        "Line Rental Included",
        "12 Month Contract",
        "No Activation Charges",
        "Up to 12Mbps average Speed",
        "Enjoy family on weekends",
      ],
    },
    {
      id: 2,
      features: [
        "Line Rental Included",
        "12 Month Contract",
        "No Activation Charges",
        "Up to 12Mbps average Speed",
        "Enjoy family on weekends",
      ],
      
    },
    {
      id: 3,
      features: [
        "Line Rental Included",
        "12 Month Contract",
        "No Activation Charges",
        "Up to 12Mbps average Speed",
        "Enjoy family on weekends",
      ],
    },
  ];

  return (
    <>
      {/* --- Hero Section (Card 1 & Card 2) --- */}
      <section className="home-section">
        <div className="card text-card">
          <h1 className="home-heading">
            Don&apos;t Suffer The Buffer,
            <br />
            Get Super Internet.
          </h1>
          <p className="home-text">
            Experience lightning-fast, reliable connectivity built to keep you
            streaming, gaming, and working without interruptions.
          </p>
          <button className="home-button">View Plans</button>
        </div>

        <div className="card image-card">
          <img src={heroImage} alt="Internet user" className="home-image" />
        </div>
      </section>

      {/* --- Experience Section (Card 3 & Card 4) --- */}
      <section className="home-section">
        <div className="card image-card">
          <img src={heroImages} alt="Internet user" className="home-image" />
        </div>

        <div className="card text-card">
          <h1 className="home-heading">
            We listen and work together for a great experience.
          </h1>
          <p className="home-text">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <button className="home-button">About</button>
        </div>
      </section>

      {/* --- Mission Section --- */}
      <section className="mission-section">
        <div className="mission-container">
          {/* Left Side */}
          <div className="mission-text">
            <h1 className="mission-heading">
              Mission Is To Bring All The Power Of Every Business.
            </h1>
            <p className="mission-description">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat.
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

      {/* --- Pricing Section --- */}
      <section className="pricing-section">
        <div className="pricing-header">
          <p className="pricing-subtitle">Our pricing plan for you</p>
          <h2 className="pricing-title">
            No Hidden Charges! Choose Your Plan Wisely.
          </h2>
        </div>

        <div className="pricing-container">
          {plans.map((plan) => (
            <div className="pricing-card" key={plan.id}>
              <h4 className="plan-title">{plan.title}</h4>
              <h3 className="plan-description">{plan.description}</h3>
              <div className="plan-price">
                <span className="price">{plan.price}</span>
                <span className="period">/ mo</span>
              </div>
            </div>
          ))}
        </div>
      </section>
          {/* --- Packages Section --- */}
      <section className="packages-section">
        <div className="packages-container">
          {packageDetails.map((pkg) => (
            <div
              className={`package-card ${pkg.active ? "active-card" : ""}`}
              key={pkg.id}
            >
              <ul className="package-features">
                {pkg.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
              <button
                className={`package-button ${
                  pkg.active ? "active-button" : ""
                }`}
              >
                View Packages
              </button>
            </div>
          ))}
        </div>
      </section>
      
    </>
  );
}
