import React from "react";
import { Link } from "react-router-dom";
import TikTokIcon from "./TikTokIcon";

const Footer = () => {
  return (
    <footer className="footer">

      {/* ── Top strip: scripture quote ── */}
      <div className="footer-quote">
        <p>"Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name."</p>
        <span>— Psalm 100:4</span>
      </div>

      {/* ── Main grid ── */}
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <img src="/imgs/chapel logo.png" alt="Chapel Of Praise Logo" />
            <h3>Chapel Of Praise</h3>
          </div>
          <p className="footer-about">
            A place of worship, belonging, and transformation. No matter where
            you are on your journey, you are always welcome here.
          </p>
          <div className="footer-socials">
            {/* Facebook */}
            <a href="#" className="social-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="#" className="social-btn" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            {/* TikTok */}
            <a href="#" className="social-btn" aria-label="TikTok">
              <TikTokIcon />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-col">
          <h4 className="footer-col-title">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/units">Units</Link></li>
            <li><Link to="/sermons">Sermons</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/first-timers">First Timers</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* Service Times */}
        <div className="footer-col">
          <h4 className="footer-col-title">Service Times</h4>
          <div className="service-block">
            <p className="service-day">Sunday Services</p>
            <p className="service-time">First Service — 8:00 AM</p>
            <p className="service-time">Second Service — 10:00 AM</p>
          </div>
          <div className="service-block">
            <p className="service-day">Tuesday</p>
            <p className="service-time">Bible Study &amp; Prayer — 6:00 PM</p>
          </div>
          <div className="service-block">
            <p className="service-day">Friday Service</p>
            <p className="service-time">Friday Service — 6:00 PM</p>
          </div>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h4 className="footer-col-title">Contact Us</h4>
          <ul className="footer-contact">
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>Pav 2,<br />Akwa Ibom state University</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.95a16 16 0 0 0 6.14 6.14l.95-.93a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>+234 801 234 5678</span>
            </li>
            <li>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>hello@chapelofpraise.org</span>
            </li>
          </ul>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <p className="footer-col-title" style={{ marginTop: "24px" }}>Stay Connected</p>
            <p className="newsletter-sub">Get weekly devotionals &amp; updates.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button type="button">Subscribe</button>
            </div>
          </div>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className="footer-bottom">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Chapel Of Praise. All rights reserved.
        </p>
        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <span className="footer-divider" />
          <a href="#">Terms of Use</a>
          <span className="footer-divider" />
          <a href="#">Sitemap</a>
        </div>
      </div>

    </footer>
  );
};

export default Footer;