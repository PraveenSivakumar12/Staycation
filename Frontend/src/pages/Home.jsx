import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Helmet } from "@dr.pogodin/react-helmet";
import {
  clearSuccessMessage,
  deleteHotel,
  fetchHotels,
  resetFilters,
  setCurrentPage,
} from "../features/hotels/hotelsSlice";
import HotelCard from "../ReuseComponent/HotelCard";
import HotelForm from "../ReuseComponent/HotelForm";
import Pagination from "../ReuseComponent/Pagination";
import PopupModal from "../ReuseComponent/PopupModal";
import "./Home.css";

function Home() {
  const dispatch = useDispatch();
  const {
    items: hotels,
    pagination,
    filters,
    status,
    mutationStatus,
    error,
    successMessage,
  } = useSelector((state) => state.hotels);

  const [showFormModal, setShowFormModal] = useState(false);
  const [hotelToEdit, setHotelToEdit] = useState(null);
  const [hotelToDelete, setHotelToDelete] = useState(null);

  // Fetch hotels whenever active search/filters or current page change
  useEffect(() => {
    dispatch(fetchHotels());
  }, [
    dispatch,
    filters.navSearch,
    filters.sidebarSearch,
    filters.minPrice,
    filters.maxPrice,
    filters.activeMode,
    pagination.currentPage,
  ]);

  const handleOpenAdd = () => {
    setHotelToEdit(null);
    setShowFormModal(true);
  };

  const handleOpenEdit = (hotel) => {
    setHotelToEdit(hotel);
    setShowFormModal(true);
  };

  const handleCloseForm = () => {
    setShowFormModal(false);
    setHotelToEdit(null);
  };

  const handleFormSuccess = () => {
    dispatch(fetchHotels());
  };

  const handleConfirmDelete = async () => {
    if (!hotelToDelete) return;
    try {
      await dispatch(deleteHotel(hotelToDelete.id)).unwrap();
      setHotelToDelete(null);

      // If we deleted the only hotel on a page > 1, step back one page
      if (hotels.length === 1 && pagination.currentPage > 1) {
        dispatch(setCurrentPage(pagination.currentPage - 1));
      } else {
        dispatch(fetchHotels());
      }
    } catch {
      setHotelToDelete(null);
    }
  };

  const handlePageChange = (newPage) => {
    dispatch(setCurrentPage(newPage));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeSearchQuery =
    filters.activeMode === "navbar" ? filters.navSearch : filters.sidebarSearch;

  const hasActiveFilters = Boolean(
    filters.navSearch.trim() ||
      filters.sidebarSearch.trim() ||
      filters.minPrice ||
      filters.maxPrice
  );

  const seoTitle = activeSearchQuery.trim()
    ? `Hotels matching "${activeSearchQuery.trim()}" | Staycation`
    : "Staycation | Find & Manage Hotels";

  return (
    <div className="home-wrapper">
      <Helmet>
        <title>{seoTitle}</title>
        <meta
          name="description"
          content="Browse, search, filter, add, edit, and explore hotels with interactive maps on Staycation."
        />
      </Helmet>

      <section className="hotel-page-header">
        <img
          src="/Staycation-logo.png"
          alt=""
          aria-hidden="true"
          className="hero-bg-watermark"
        />

        <div className="header-text">
          <span className="hero-eyebrow">Book • Stay • Relax</span>
          <h2>Explore Handpicked Stays</h2>
          <p className="hero-subtitle">
            Make your trip restful and comfortable with verified listings and
            live location maps.
          </p>
          <div className="hero-actions">
            <button type="button" className="addhotel" onClick={handleOpenAdd}>
              + Add Hotel
            </button>
          </div>
        </div>

        <div className="hero-logo-showcase" aria-hidden="true">
          <img
            src="/Staycation-logo.png"
            alt="Staycation"
            className="hero-showcase-img"
          />
        </div>
      </section>

      <div className="results-bar">
        <div className="results-left">
          <span className="search-found">
            {pagination.totalHotels}{" "}
            {pagination.totalHotels === 1 ? "hotel found" : "hotels found"}
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              className="clear-filters-pill"
              onClick={() => dispatch(resetFilters())}
            >
              Clear filters &times;
            </button>
          )}
        </div>
        {pagination.totalHotels > 0 && (
          <span className="page-summary">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
        )}
      </div>

      {status === "loading" && (
        <div className="loading-skeleton-list" aria-busy="true">
          {[1, 2, 3].map((item) => (
            <div key={item} className="skeleton-card">
              <div className="skeleton-img" />
              <div className="skeleton-lines">
                <div className="skeleton-line title" />
                <div className="skeleton-line short" />
                <div className="skeleton-line" />
              </div>
            </div>
          ))}
        </div>
      )}

      {status === "failed" && (
        <div className="state-message error-box">
          <img
            src="/Staycation-logo.png"
            alt=""
            aria-hidden="true"
            className="state-logo"
          />
          <p>{error || "Could not load hotels from the server."}</p>
          <button
            type="button"
            className="retry-btn"
            onClick={() => dispatch(fetchHotels())}
          >
            Try Again
          </button>
        </div>
      )}

      {status !== "loading" && status !== "failed" && hotels.length === 0 && (
        <div className="state-message empty-box">
          <img
            src="/Staycation-logo.png"
            alt="Staycation"
            className="state-logo"
          />
          <h3>No matching stays found</h3>
          <p>
            Try adjusting your search keywords or budget range, or add a new
            hotel listing.
          </p>
          <div className="state-actions">
            {hasActiveFilters && (
              <button
                type="button"
                className="retry-btn"
                onClick={() => dispatch(resetFilters())}
              >
                Clear Filters
              </button>
            )}
            <button
              type="button"
              className="addhotel"
              onClick={handleOpenAdd}
            >
              + Add Hotel
            </button>
          </div>
        </div>
      )}

      {status !== "loading" && hotels.length > 0 && (
        <div className="Hotel-list">
          {hotels.map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onEdit={handleOpenEdit}
              onDelete={(item) => setHotelToDelete(item)}
            />
          ))}
        </div>
      )}

      <Pagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        onPageChange={handlePageChange}
      />

      {showFormModal && (
        <HotelForm
          key={hotelToEdit ? hotelToEdit.id : "add-hotel"}
          hotelToEdit={hotelToEdit}
          onClose={handleCloseForm}
          onSuccess={handleFormSuccess}
          isModal
        />
      )}

      <PopupModal
        isOpen={Boolean(hotelToDelete)}
        type="confirm"
        title="Delete Hotel?"
        message={
          hotelToDelete
            ? `Are you sure you want to delete "${hotelToDelete.title}"?`
            : ""
        }
        confirmText="Yes, Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setHotelToDelete(null)}
        isLoading={mutationStatus === "loading"}
      />

      <PopupModal
        isOpen={Boolean(successMessage)}
        type="success"
        title="Success!"
        message={successMessage}
        onConfirm={() => dispatch(clearSuccessMessage())}
      />
    </div>
  );
}

export default Home;
