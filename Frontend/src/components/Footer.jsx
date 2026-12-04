import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo-badge">
            <img
              src="/Staycation-logo.png"
              alt="Staycation Logo"
              className="footer-logo-img"
            />
          </div>
          <div>
            <h3>Staycation</h3>
            <p>
              Discover comfortable hotels, explore exact map locations, and
              manage your listings easily.
            </p>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/add-hotel">Add Hotel</Link>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>support@staycation.local</p>
          <p>Chennai, Tamil Nadu, India</p>
          <span className="footer-tagline-pill">Book • Stay • Relax</span>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} Staycation Hotel Listings. All rights
        reserved.
      </div>
    </footer>
  );
}

export default Footer;
