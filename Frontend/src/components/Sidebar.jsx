import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { resetFilters, setFilters } from "../features/hotels/hotelsSlice";
import "./Sidebar.css";

function SidebarForm({ appliedFilters }) {
  const dispatch = useDispatch();

  const [localFilters, setLocalFilters] = useState({
    search: appliedFilters.search,
    minPrice: appliedFilters.minPrice,
    maxPrice: appliedFilters.maxPrice,
  });

  const handleApply = (e) => {
    e.preventDefault();
    dispatch(setFilters(localFilters));
  };

  const handleReset = () => {
    setLocalFilters({ search: "", minPrice: "", maxPrice: "" });
    dispatch(resetFilters());
  };

  return (
    <form className="filter" onSubmit={handleApply}>
      <h2>Find Your Stay</h2>
      <p className="filter-subtitle">
        Search by hotel title or filter by price range.
      </p>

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
  const filterKey = `${appliedFilters.search}-${appliedFilters.minPrice}-${appliedFilters.maxPrice}`;

  return (
    <aside className="side-bar">
      <SidebarForm key={filterKey} appliedFilters={appliedFilters} />
    </aside>
  );
}

export default Sidebar;
