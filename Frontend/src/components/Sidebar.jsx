import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { resetFilters, setSidebarFilters } from "../features/hotels/hotelsSlice";
import "./Sidebar.css";

const BUDGET_PRESETS = [
  { label: "Under ₹3,000", minPrice: "", maxPrice: "3000" },
  { label: "₹3k – ₹7k", minPrice: "3000", maxPrice: "7000" },
  { label: "₹7,000+", minPrice: "7000", maxPrice: "" },
];

function SidebarForm({ appliedFilters, onAfterAction }) {
  const dispatch = useDispatch();

  const [localFilters, setLocalFilters] = useState({
    search: appliedFilters.sidebarSearch,
    minPrice: appliedFilters.minPrice,
    maxPrice: appliedFilters.maxPrice,
  });

  const handleApply = (e) => {
    e.preventDefault();
    dispatch(setSidebarFilters(localFilters));
    if (onAfterAction) onAfterAction();
  };

  const handleReset = () => {
    setLocalFilters({ search: "", minPrice: "", maxPrice: "" });
    dispatch(resetFilters());
    if (onAfterAction) onAfterAction();
  };

  const handlePreset = (preset) => {
    const next = {
      ...localFilters,
      minPrice: preset.minPrice,
      maxPrice: preset.maxPrice,
    };
    setLocalFilters(next);
    dispatch(setSidebarFilters(next));
    if (onAfterAction) onAfterAction();
  };

  return (
    <form className="filter" onSubmit={handleApply}>
      <div className="filter-header-row">
        <div>
          <h2>Find Your Stay</h2>
          <p className="filter-subtitle">
            Search by hotel title or filter by price range.
          </p>
        </div>
        {onAfterAction && (
          <button
            type="button"
            className="mobile-filter-close"
            onClick={onAfterAction}
            aria-label="Close filters"
          >
            &times;
          </button>
        )}
      </div>

      <div className="filter-group">
        <label htmlFor="sidebar-search">Hotel Title</label>
        <input
          id="sidebar-search"
          type="text"
          placeholder="e.g., Ocean Breeze, Palace..."
          value={localFilters.search}
          onChange={(e) =>
            setLocalFilters({ ...localFilters, search: e.target.value })
          }
        />
      </div>

      <div className="filter-group">
        <label>Price Range (₹)</label>

        <div className="price-inputs">
          <input
            type="number"
            placeholder="Min"
            min="0"
            value={localFilters.minPrice}
            onChange={(e) =>
              setLocalFilters({ ...localFilters, minPrice: e.target.value })
            }
            aria-label="Minimum price"
          />

          <span>to</span>

          <input
            type="number"
            placeholder="Max"
            min="0"
            value={localFilters.maxPrice}
            onChange={(e) =>
              setLocalFilters({ ...localFilters, maxPrice: e.target.value })
            }
            aria-label="Maximum price"
          />
        </div>

        <div className="preset-chips" aria-label="Quick price presets">
          {BUDGET_PRESETS.map((preset) => {
            const isSelected =
              String(localFilters.minPrice) === preset.minPrice &&
              String(localFilters.maxPrice) === preset.maxPrice;
            return (
              <button
                key={preset.label}
                type="button"
                className={`preset-chip ${isSelected ? "active" : ""}`}
                onClick={() => handlePreset(preset)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <button type="submit" className="filter-btn">
        Apply Filters
      </button>
      <button type="button" className="reset-btn" onClick={handleReset}>
        Reset Filters
      </button>
    </form>
  );
}

function Sidebar() {
  const appliedFilters = useSelector((state) => state.hotels.filters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filterKey = `${appliedFilters.sidebarSearch}-${appliedFilters.minPrice}-${appliedFilters.maxPrice}-${appliedFilters.activeMode}`;
  const activeCount = [
    appliedFilters.sidebarSearch.trim(),
    appliedFilters.minPrice,
    appliedFilters.maxPrice,
  ].filter(Boolean).length;

  return (
    <aside className="side-bar-wrapper">
      {/* Single Filter button shown only on mobile */}
      <button
        type="button"
        className="mobile-filter-toggle"
        onClick={() => setMobileFiltersOpen((prev) => !prev)}
        aria-expanded={mobileFiltersOpen}
      >
        <span className="mobile-filter-label">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filter Hotels
          {activeCount > 0 && (
            <span className="filter-count-badge">{activeCount}</span>
          )}
        </span>
        <span>{mobileFiltersOpen ? "Hide" : "Open"}</span>
      </button>

      {/* Filter panel: always visible on desktop, toggled on mobile */}
      <div className={`side-bar ${mobileFiltersOpen ? "mobile-open" : ""}`}>
        <SidebarForm
          key={filterKey}
          appliedFilters={appliedFilters}
          onAfterAction={() => setMobileFiltersOpen(false)}
        />
      </div>

      {/* Decorative Staycation showcase filling empty vertical sidebar area on desktop */}
      <div className="sidebar-brand-card">
        <div className="sidebar-brand-visual">
          <img
            src="/Staycation-logo.png"
            alt="Staycation — Book, Stay, Relax"
            className="sidebar-brand-logo"
          />
        </div>
        <p className="sidebar-brand-caption">
          Curated stays with interactive map pins and transparent nightly rates.
        </p>
        <Link to="/add-hotel" className="sidebar-brand-cta">
          List Your Property &rarr;
        </Link>
      </div>
    </aside>
  );
}

export default Sidebar;
