import { Helmet } from "@dr.pogodin/react-helmet";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <section className="about-page">
      <Helmet>
        <title>About Us | Staycation</title>
        <meta
          name="description"
          content="Learn about Staycation, a simple full-stack hotel listing platform built with React, Redux Toolkit, Express, and PostgreSQL."
        />
      </Helmet>

      <div className="about-hero">
        <div className="about-hero-text">
          <span className="about-eyebrow">Our Story</span>
          <h2>About Staycation</h2>
          <p>
            Staycation helps travelers discover comfortable stays across India
            and lets property owners easily list, update, and manage their
            hotels with live map coordinates.
          </p>
          <div className="about-cta-row">
            <Link to="/" className="about-cta">
              Browse All Hotels &rarr;
            </Link>
            <Link to="/add-hotel" className="about-cta-secondary">
              + List a Hotel
            </Link>
          </div>
        </div>

        <div className="about-hero-logo-box">
          <img
            src="/Staycation-logo.png"
            alt="Staycation Brand Logo"
            className="about-hero-logo"
          />
        </div>
      </div>

      <div className="about-highlights">
        <div className="about-card">
          <div className="about-card-icon" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <h3>Easy Search &amp; Filters</h3>
          <p>Quickly filter properties by hotel title and budget range.</p>
        </div>

        <div className="about-card">
          <div className="about-card-icon" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <h3>Interactive Map View</h3>
          <p>
            Every hotel page uses the Geolocation API and coordinates to show
            you where it is located.
          </p>
        </div>

        <div className="about-card">
          <div className="about-card-icon" aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
          </div>
          <h3>Simple Management</h3>
          <p>
            Add new hotels, update photos and prices, or remove listings
            anytime.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
