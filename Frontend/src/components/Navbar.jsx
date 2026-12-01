import { useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../features/hotels/hotelsSlice";
import "./Navbar.css";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reduxSearch = useSelector((state) => state.hotels.filters.search);
  const searchInputRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchInputRef.current ? searchInputRef.current.value : "";
    dispatch(setFilters({ search: query }));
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
          <img
            src="/Staycation-logo.png"
            alt="Staycation Logo"
            className="image-logo"
          />
          <span className="brand-name">Staycation</span>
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
          key={reduxSearch}
          className="navbar-search"
          onSubmit={handleSearchSubmit}
        >
          <input
            ref={searchInputRef}
            type="text"
            defaultValue={reduxSearch}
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
            to="/add-hotel"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-active" : "")}
          >
            Add Hotel
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) => (isActive ? "nav-active" : "")}
          >
            About Us
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
