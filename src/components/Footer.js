import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import logo from "../assets/skline.png.jpeg";
import gpay from "../assets/gpay.png.jpeg";
import phonepe from "../assets/phonepay.png.jpeg";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Left Section */}
        <div className="footer-left">
          <img src={logo} alt="SKLLINK Logo" className="footer-logo" />
          <p className="footer-text">
            Receive updates and latest news direct from us. Simply enter.
          </p>
          <p className="footer-phone">
            <span>+91</span> <strong>8483878812</strong>
          </p>
          <p className="footer-email">
            Email Us: <br />
            <a href="mailto:skylinkbroadband1150@gmail.com">
              skylinkbroadband1150@gmail.com
            </a>
          </p>
        </div>

        {/* Middle Links */}
        <div className="footer-links">
          <div className="footer-column">
            <h3>OUR SUPPORT</h3>
            <ul>
              <li>
                <a href="/pay-now">Pay Now</a>
              </li>
              <li>
                <a href="/register-complaint">Register Complaint</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>QUICK LINKS</h3>
            <ul>
              <li>
                <a href="/about">About</a>
              </li>
              <li>
                <a href="/plans">Plans</a>
              </li>
              <li>
                <a href="/services">Services</a>
              </li>
              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>ABOUT US</h3>
            <p>Subscribe now to get daily updates.</p>
          </div>
        </div>

        {/* Payment Section */}
        <div className="footer-payment">
          <h3>SCAN & PAY</h3>
          <div className="payment-qr-container">
            <div className="qr-card">
              <img src={gpay} alt="Google Pay QR" className="qr-img" />
              <p>Google Pay</p>
            </div>
            <div className="qr-card">
              <img src={phonepe} alt="PhonePe QR" className="qr-img" />
              <p>PhonePe</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <div className="social-icons">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            <FaLinkedinIn />
          </a>
        </div>

        <p className="copyright">
          © 2025 <strong>SKLLINK BROADBAND Services</strong> — All rights reserved |
        </p>
      </div>
    </footer>
  );
}
