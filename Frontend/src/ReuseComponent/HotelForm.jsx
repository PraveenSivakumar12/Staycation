import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { createHotel, updateHotel } from "../features/hotels/hotelsSlice";
import { getHotelImageUrl } from "../config/api";
import "./HotelForm.css";

function HotelForm({
  hotelToEdit = null,
  onClose = null,
  onSuccess = null,
  isModal = true,
}) {
  const dispatch = useDispatch();
  const { mutationStatus } = useSelector((state) => state.hotels);
  const isEditMode = Boolean(hotelToEdit);

  const [imagePreview, setImagePreview] = useState(
    hotelToEdit ? getHotelImageUrl(hotelToEdit.image_path) : null
  );
  const [submitError, setSubmitError] = useState("");
  const [geoMessage, setGeoMessage] = useState("");

  const initialValues = {
    image: null,
    title: hotelToEdit?.title || "",
    description: hotelToEdit?.description || "",
    latitude: hotelToEdit?.latitude ?? "",
    longitude: hotelToEdit?.longitude ?? "",
    price: hotelToEdit?.price ?? "",
  };

  const validationSchema = Yup.object({
    title: Yup.string()
      .trim()
      .min(3, "Hotel title must be at least 3 characters")
      .required("Hotel title is required"),

    description: Yup.string()
      .trim()
      .min(10, "Description must contain at least 10 characters")
      .required("Description is required"),

    latitude: Yup.number()
      .typeError("Latitude must be a valid number")
      .min(-90, "Latitude must be between -90 and 90")
      .max(90, "Latitude must be between -90 and 90")
      .required("Latitude is required"),

    longitude: Yup.number()
      .typeError("Longitude must be a valid number")
      .min(-180, "Longitude must be between -180 and 180")
      .max(180, "Longitude must be between -180 and 180")
      .required("Longitude is required"),

    price: Yup.number()
      .typeError("Price must be a number")
      .positive("Price must be greater than zero")
      .required("Price is required"),

    image: Yup.mixed()
      .nullable()
      .test("requiredOnCreate", "Hotel image is required", (value) => {
        // Image is required when adding, optional when editing an existing hotel
        if (isEditMode) return true;
        return Boolean(value);
      })
      .test(
        "fileType",
        "Only JPG, PNG and WebP images are allowed",
        (value) =>
          !value ||
          ["image/jpeg", "image/png", "image/webp"].includes(value.type)
      )
      .test(
        "fileSize",
        "Image size must be less than 5 MB",
        (value) => !value || value.size <= 5 * 1024 * 1024
      ),
  });

  const handleUseCurrentLocation = (setFieldValue) => {
    if (!navigator.geolocation) {
      setGeoMessage("Geolocation is not supported by your browser.");
      return;
    }

    setGeoMessage("Detecting your coordinates...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFieldValue("latitude", Number(position.coords.latitude.toFixed(6)));
        setFieldValue("longitude", Number(position.coords.longitude.toFixed(6)));
        setGeoMessage("Current coordinates filled!");
      },
      () => {
        setGeoMessage("Could not access location. Please enter coordinates manually.");
      }
    );
  };

  const handleSubmit = async (values, { resetForm }) => {
    setSubmitError("");

    const formData = new FormData();
    formData.append("title", values.title.trim());
    formData.append("description", values.description.trim());
    formData.append("latitude", String(values.latitude));
    formData.append("longitude", String(values.longitude));
    formData.append("price", String(values.price));

    if (values.image) {
      formData.append("image", values.image);
    }

    try {
      if (isEditMode) {
        await dispatch(
          updateHotel({ id: hotelToEdit.id, formData })
        ).unwrap();
      } else {
        await dispatch(createHotel(formData)).unwrap();
        resetForm();
        setImagePreview(null);
      }

      if (onSuccess) {
        onSuccess();
      }
      if (onClose) {
        onClose();
      }
    } catch (error) {
      setSubmitError(error || "Something went wrong. Please try again.");
    }
  };

  const formCard = (
    <div className="hotel-form">
      <div className="hotel-form-header">
        <div className="hotel-form-title-group">
          <img
            src="/Staycation-logo.png"
            alt="Staycation"
            className="form-brand-crest"
          />
          <div>
            <h2>{isEditMode ? "Edit Hotel Details" : "Add New Hotel"}</h2>
            <p className="hotel-form-subtitle">
              {isEditMode
                ? "Update hotel information or upload a new photo."
                : "Fill in the details below to list a new hotel."}
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            className="close-form"
            onClick={onClose}
            aria-label="Close form"
          >
            &times;
          </button>
        )}
      </div>

      {submitError && <div className="form-api-error">{submitError}</div>}

      <Formik
        initialValues={initialValues}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ setFieldValue }) => (
          <Form>
            <div className="form-group">
              <label htmlFor="hotel-image">
                Hotel Image {isEditMode ? "(Optional — keep current or upload new)" : "*"}
              </label>

              <input
                type="file"
                id="hotel-image"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  const file = event.currentTarget.files[0];
                  setFieldValue("image", file || null);

                  if (file) {
                    setImagePreview(URL.createObjectURL(file));
                  } else if (hotelToEdit) {
                    setImagePreview(getHotelImageUrl(hotelToEdit.image_path));
                  } else {
                    setImagePreview(null);
                  }
                }}
              />

              <ErrorMessage
                name="image"
                component="div"
                className="error-message"
              />

              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Selected hotel preview"
                  className="image-preview"
                />
              )}
            </div>

            <div className="form-group">
              <label htmlFor="title">Hotel Title *</label>
              <Field
                type="text"
                name="title"
                id="title"
                placeholder="e.g., Ocean Breeze Resort Chennai"
              />
              <ErrorMessage
                name="title"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-group">
              <label htmlFor="price">Price per Night (₹) *</label>
              <Field
                type="number"
                name="price"
                id="price"
                placeholder="e.g., 2500"
                min="1"
                step="any"
              />
              <ErrorMessage
                name="price"
                component="div"
                className="error-message"
              />
            </div>

            <div className="coords-section">
              <div className="coords-header">
                <span>Location Coordinates *</span>
                <button
                  type="button"
                  className="geo-fill-btn"
                  onClick={() => handleUseCurrentLocation(setFieldValue)}
                >
                  Use My Location
                </button>
              </div>
              {geoMessage && <small className="geo-hint">{geoMessage}</small>}

              <div className="coords-row">
                <div className="form-group">
                  <label htmlFor="latitude">Latitude</label>
                  <Field
                    type="number"
                    name="latitude"
                    id="latitude"
                    placeholder="e.g., 13.0827"
                    step="any"
                  />
                  <ErrorMessage
                    name="latitude"
                    component="div"
                    className="error-message"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="longitude">Longitude</label>
                  <Field
                    type="number"
                    name="longitude"
                    id="longitude"
                    placeholder="e.g., 80.2707"
                    step="any"
                  />
                  <ErrorMessage
                    name="longitude"
                    component="div"
                    className="error-message"
                  />
                </div>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <Field
                as="textarea"
                name="description"
                id="description"
                placeholder="Describe the hotel rooms, amenities, and surroundings..."
                rows="4"
              />
              <ErrorMessage
                name="description"
                component="div"
                className="error-message"
              />
            </div>

            <div className="form-actions">
              {onClose && (
                <button
                  type="button"
                  className="cancel-form-btn"
                  onClick={onClose}
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="submit-hotel"
                disabled={mutationStatus === "loading"}
              >
                {mutationStatus === "loading"
                  ? "Saving..."
                  : isEditMode
                  ? "Update Hotel"
                  : "Add Hotel"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );

  if (isModal) {
    return <div className="hotel-form-container">{formCard}</div>;
  }

  return (
    <div className="hotel-form-page-wrapper">
      <aside className="form-side-showcase" aria-hidden="true">
        <img
          src="/Staycation-logo.png"
          alt=""
          className="form-side-logo"
        />
        <h3>Host on Staycation</h3>
        <p>
          Showcase your property with crisp photos, nightly rates, and exact
          coordinates for travelers exploring the map.
        </p>
        <ul className="form-side-tips">
          <li>High-resolution JPG, PNG, or WebP cover image</li>
          <li>One-click geolocation coordinate detection</li>
          <li>Instant listing updates across search &amp; map</li>
        </ul>
      </aside>
      {formCard}
    </div>
  );
}

export default HotelForm;
