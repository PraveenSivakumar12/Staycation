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

      <h2>About Staycation</h2>
      <p>
        Staycation helps travelers discover comfortable stays across India and
        lets property owners easily list, update, and manage their hotels with
        live map coordinates.
      </p>

      <div className="about-highlights">
        <div className="about-card">
          <h3>Easy Search &amp; Filters</h3>
          <p>Quickly filter properties by hotel title and budget range.</p>
        </div>
        <div className="about-card">
          <h3>Interactive Map View</h3>
          <p>
            Every hotel page uses the Geolocation API and coordinates to show
            you where it is located.
          </p>
        </div>
        <div className="about-card">
          <h3>Simple Management</h3>
          <p>Add new hotels, update photos and prices, or remove listings anytime.</p>
        </div>
      </div>

      <Link to="/" className="about-cta">
        Browse All Hotels &rarr;
      </Link>
    </section>
  );
}

export default About;
