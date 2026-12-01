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

  // Fetch hotels whenever filters or current page change
  useEffect(() => {
    dispatch(fetchHotels());
  }, [
    dispatch,
    filters.search,
    filters.minPrice,
    filters.maxPrice,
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
    const scrollArea = document.querySelector(".main-scroll-area");
    if (scrollArea) {
      scrollArea.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const seoTitle = filters.search
    ? `Hotels matching "${filters.search}" | Staycation`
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

      <div className="hotel-page-header">
        <div className="header-text">
          <h2>Explore Hotels</h2>
          <span>Make your trip restful and comfortable</span>
        </div>

        <button type="button" className="addhotel" onClick={handleOpenAdd}>
          + Add Hotel
        </button>
      </div>

      <div className="results-bar">
        <span className="search-found">
          {pagination.totalHotels}{" "}
          {pagination.totalHotels === 1 ? "hotel found" : "hotels found"}
        </span>
        {pagination.totalHotels > 0 && (
          <span className="page-summary">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
        )}
      </div>

      {status === "loading" && (
        <div className="state-message">Loading hotels...</div>
      )}

      {status === "failed" && (
        <div className="state-message error-box">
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
          <p>No hotels found matching your filters.</p>
          <button
            type="button"
            className="retry-btn"
            onClick={() => dispatch(resetFilters())}
          >
            Clear Filters
          </button>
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
