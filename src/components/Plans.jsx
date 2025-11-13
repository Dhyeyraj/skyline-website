import React from "react";
import "./Plans.css";
import planImage from "../assets/sklplane.png.jpeg"; // 🖼️ your provided image

const Plans = () => {
  const plans = [
    {
      title: "Basic Plan",
      price: "$20 / mo",
      speed: "30 Mbps",
      features: ["Unlimited Data", "Free Router", "24/7 Support"],
    },
    {
      title: "Standard Plan",
      price: "$25 / mo",
      speed: "50 Mbps",
      features: ["Unlimited Data", "Free Installation", "Priority Support"],
    },
    {
      title: "Premium Plan",
      price: "$30 / mo",
      speed: "200 Mbps",
      features: ["Unlimited Data", "Free WiFi  Router", "VIP Support"],
    },
  ];

  return (
    <section className="plans-section">
      <div className="plans-container">
        {/* Left Side: Animated Image */}
        <div className="plans-image-wrapper">
          <img
            src={planImage}
            alt="Internet Plans"
            className="plans-image"
          />
          <div className="plans-image-glow"></div>
        </div>

        {/* Right Side: Plan Cards */}
        <div className="plans-content">
          <h2 className="plans-title">Our Internet Plans</h2>
          <p className="plans-subtitle">
            Choose a plan that fits your needs
          </p>

          <div className="plans-grid">
            {plans.map((plan, index) => (
              <div className="plan-card" key={index}>
                <h3>{plan.title}</h3>
                <p className="plan-price">{plan.price}</p>
                <p className="plan-speed">{plan.speed}</p>
                <ul>
                  {plan.features.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
                <button className="plan-button">Choose Plan</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Plans;
