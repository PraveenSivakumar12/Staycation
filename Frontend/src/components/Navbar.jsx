import { useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setNavbarSearch } from "../features/hotels/hotelsSlice";
import "./Navbar.css";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const navSearch = useSelector((state) => state.hotels.filters.navSearch);
  const searchInputRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchInputRef.current ? searchInputRef.current.value : "";
    dispatch(setNavbarSearch(query));
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="navbar-top">
        <Link to="/" className="brand-link" onClick={closeMenu}>
          <div className="brand-logo-wrap">
            <img
              src="/Staycation-logo.png"
              alt="Staycation Logo"
              className="image-logo"
            />
          </div>
          <div className="brand-text">
            <span className="brand-name">Staycation</span>
            <span className="brand-tagline">Book • Stay • Relax</span>
          </div>
        </Link>

        {/* 3-line hamburger button visible only on mobile */}
        <button
          type="button"
          className={`hamburger-btn ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </div>

      <div className={`navbar-menu ${menuOpen ? "show" : ""}`}>
        <form
          key={navSearch}
          className="navbar-search"
          onSubmit={handleSearchSubmit}
        >
          <span className="search-icon" aria-hidden="true">
            <svg
              width="16"
              height="16"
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
          </span>
          <input
            ref={searchInputRef}
            type="text"
            defaultValue={navSearch}
            placeholder="Search hotels by title..."
            aria-label="Search hotels by title"
          />
          <button type="submit">Search</button>
        </form>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-active" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-active" : "")}
          >
            About Us
          </NavLink>
          <NavLink
            to="/add-hotel"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-active nav-cta" : "nav-cta"
            }
          >
            + Add Hotel
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
