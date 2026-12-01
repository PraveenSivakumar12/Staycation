import { useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setFilters } from "../features/hotels/hotelsSlice";
import "./Navbar.css";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reduxSearch = useSelector((state) => state.hotels.filters.search);
  const searchInputRef = useRef(null);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const query = searchInputRef.current ? searchInputRef.current.value : "";
    dispatch(setFilters({ search: query }));
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="brand-link">
        <img
          src="/Staycation-logo.png"
          alt="Staycation Logo"
          className="image-logo"
        />
        <span className="brand-name">Staycation</span>
      </Link>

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
          className={({ isActive }) => (isActive ? "nav-active" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/add-hotel"
          className={({ isActive }) => (isActive ? "nav-active" : "")}
        >
          Add Hotel
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "nav-active" : "")}
        >
          About Us
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
