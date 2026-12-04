import { useNavigate } from "react-router-dom";
import { getHotelImageUrl } from "../config/api";
import "./HotelCard.css";

function HotelCard({ hotel, onEdit, onDelete }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/hotels/${hotel.id}`);
  };

  return (
    <article
      className="Product-card"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      <div className="hotel-image">
        <img
          src={getHotelImageUrl(hotel.image_path)}
          alt={`${hotel.title} exterior view`}
          onError={(e) => {
            e.currentTarget.src = "/Staycation-logo.png";
          }}
        />
      </div>

      <div className="hotel-details">
        <h3 className="hotel-title">{hotel.title}</h3>

        <p className="hotel-coords">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Lat: {Number(hotel.latitude).toFixed(4)} | Lng:{" "}
          {Number(hotel.longitude).toFixed(4)}
        </p>

        <p className="hotel-description">{hotel.description}</p>
      </div>

      <div className="hotel-card-side">
        <div className="hotel-price-box">
          <span className="hotel-price">
            ₹{Number(hotel.price).toLocaleString("en-IN")}
          </span>
          <span className="hotel-price-note">per night</span>
        </div>

        <div className="hotel-card-actions">
          <button
            type="button"
            className="card-btn view-btn"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/hotels/${hotel.id}`);
            }}
          >
            View Details
          </button>

          <div className="card-crud-row">
            <button
              type="button"
              className="card-btn edit-btn"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(hotel);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="card-btn delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(hotel);
              }}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;
