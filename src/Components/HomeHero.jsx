import { Link } from "react-router-dom";
import "./HomeHero.css";

export default function HomeHero() {
  return (
    <section id="Home" className="cop-hero">
      <div className="cop-hero-bg" aria-hidden="true"></div>

      <div className="cop-hero-inner">
        <p className="cop-hero-eyebrow">Welcome to Chapel Of Praise</p>

        <h1 className="cop-hero-title">
          <span className="cop-hero-title-small">The Biggest</span>{" "}
          <span className="cop-hero-title-giant">Family</span>{" "}
          <span className="cop-hero-title-tag">On Campus</span>
        </h1>

        <div className="cop-hero-stage">
          <figure className="cop-hero-photo">
            <img
              src="/imgs/mams2.jpg"
              alt="A minister speaking from the pulpit during a service at Chapel Of Praise"
            />

            <span className="cop-hero-badge">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              AKSU Main Campus
            </span>
          </figure>

          <div className="cop-hero-card">
            <p>
              We are a church family committed to sharing the truth of God’s
              Word and raising lives that reflect His purpose.
            </p>

            <div className="cop-hero-actions">
              <Link to="/contact" className="cop-btn cop-btn-primary">
                Become a member
              </Link>
              <Link to="/about" className="cop-btn cop-btn-outline">
                Join a service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
