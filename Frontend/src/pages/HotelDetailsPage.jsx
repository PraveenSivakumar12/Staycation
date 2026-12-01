import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Helmet } from "@dr.pogodin/react-helmet";
import {
  clearSuccessMessage,
  deleteHotel,
  fetchHotelById,
} from "../features/hotels/hotelsSlice";
import { getHotelImageUrl } from "../config/api";
import HotelMap from "../components/HotelMap";
import HotelForm from "../ReuseComponent/HotelForm";
import PopupModal from "../ReuseComponent/PopupModal";
import "./HotelDetailsPage.css";

function HotelDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { selectedHotel, detailStatus, mutationStatus, error, successMessage } =
    useSelector((state) => state.hotels);

  const [showEditForm, setShowEditForm] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletedSuccess, setDeletedSuccess] = useState(false);

  useEffect(() => {
    dispatch(fetchHotelById(id));
  }, [dispatch, id]);

  const handleConfirmDelete = async () => {
    try {
      await dispatch(deleteHotel(selectedHotel.id)).unwrap();
      setShowDeleteConfirm(false);
      setDeletedSuccess(true);
    } catch {
      setShowDeleteConfirm(false);
    }
  };

  if (detailStatus === "loading") {
    return (
      <div className="detail-status-box">
        <Helmet>
          <title>Loading Hotel | Staycation</title>
        </Helmet>
        <p>Loading hotel details...</p>
      </div>
    );
  }

  if (detailStatus === "failed" || !selectedHotel) {
    return (
      <div className="detail-status-box">
        <Helmet>
          <title>Hotel Not Found | Staycation</title>
        </Helmet>
        <h2>Hotel Not Found</h2>
        <p>{error || "We could not find the requested hotel."}</p>
        <button
          type="button"
          className="back-home-btn"
          onClick={() => navigate("/")}
        >
          &larr; Back to Hotels
        </button>
      </div>
    );
  }

  return (
    <div className="hotel-detail-page">
      <Helmet>
        <title>{selectedHotel.title} | Staycation</title>
        <meta
          name="description"
          content={selectedHotel.description.slice(0, 155)}
        />
      </Helmet>

      <div className="detail-top-bar">
        <button
          type="button"
          className="back-home-btn"
          onClick={() => navigate("/")}
        >
          &larr; Back to Hotels
        </button>

        <div className="detail-action-buttons">
          <button
            type="button"
            className="detail-edit-btn"
            onClick={() => setShowEditForm(true)}
          >
            Edit Hotel
          </button>
          <button
            type="button"
            className="detail-delete-btn"
            onClick={() => setShowDeleteConfirm(true)}
          >
            Delete Hotel
          </button>
        </div>
      </div>

      <div className="detail-hero-card">
        <div className="detail-image-wrapper">
          <img
            src={getHotelImageUrl(selectedHotel.image_path)}
            alt={`${selectedHotel.title} full view`}
            onError={(e) => {
              e.currentTarget.src = "/Staycation-logo.png";
            }}
          />
        </div>

        <div className="detail-info">
          <div className="detail-title-row">
            <h1>{selectedHotel.title}</h1>
            <div className="detail-price-tag">
              ₹{Number(selectedHotel.price).toLocaleString("en-IN")}
              <span> / night</span>
            </div>
          </div>

          <div className="detail-meta-pills">
            <span>Latitude: {Number(selectedHotel.latitude).toFixed(4)}</span>
            <span>Longitude: {Number(selectedHotel.longitude).toFixed(4)}</span>
          </div>

          <h3>About This Hotel</h3>
          <p className="detail-description-text">{selectedHotel.description}</p>
        </div>
      </div>

      <HotelMap
        latitude={selectedHotel.latitude}
        longitude={selectedHotel.longitude}
        title={selectedHotel.title}
      />

      {showEditForm && (
        <HotelForm
          hotelToEdit={selectedHotel}
          onClose={() => setShowEditForm(false)}
          onSuccess={() => dispatch(fetchHotelById(id))}
        />
      )}

      <PopupModal
        isOpen={showDeleteConfirm}
        type="confirm"
        title="Delete Hotel?"
        message={`Are you sure you want to delete "${selectedHotel.title}"?`}
        confirmText="Yes, Delete"
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteConfirm(false)}
        isLoading={mutationStatus === "loading"}
      />

      <PopupModal
        isOpen={Boolean(successMessage)}
        type="success"
        title="Success!"
        message={successMessage}
        onConfirm={() => {
          dispatch(clearSuccessMessage());
          if (deletedSuccess) {
            navigate("/");
          }
        }}
      />
    </div>
  );
}

export default HotelDetailsPage;
