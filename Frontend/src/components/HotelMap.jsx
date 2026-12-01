import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./HotelMap.css";

// Calculate distance in kilometers between two lat/lng coordinates (Haversine formula)
function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function HotelMap({ latitude, longitude, title }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  const [userLocation, setUserLocation] = useState(null);
  const [geoStatus, setGeoStatus] = useState(() =>
    navigator.geolocation
      ? "Detecting your location using Geolocation API..."
      : "Geolocation API is not supported by this browser."
  );

  const hotelLat = Number(latitude);
  const hotelLng = Number(longitude);

  // Ask browser Geolocation API for the user's current position
  const requestUserLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus("Geolocation API is not supported by this browser.");
      return;
    }

    setGeoStatus("Detecting your location using Geolocation API...");
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setGeoStatus("Your live location detected");
      },
      () => {
        setGeoStatus("Location permission denied or unavailable. Showing hotel pin.");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setGeoStatus("Your live location detected");
      },
      () => {
        setGeoStatus("Location permission denied or unavailable. Showing hotel pin.");
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }, []);

  // Initialize / update Leaflet map whenever hotel coordinates or userLocation change
  useEffect(() => {
    if (!mapContainerRef.current || Number.isNaN(hotelLat) || Number.isNaN(hotelLng)) {
      return;
    }

    // Clean up existing map instance before creating a fresh one
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const map = L.map(mapContainerRef.current).setView([hotelLat, hotelLng], 13);
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 19,
    }).addTo(map);

    // Custom CSS divIcon avoids broken Vite asset URLs for default Leaflet markers
    const hotelPin = L.divIcon({
      className: "custom-map-pin hotel-pin",
      html: '<div class="pin-dot hotel-dot"></div>',
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    const hotelMarker = L.marker([hotelLat, hotelLng], { icon: hotelPin })
      .addTo(map)
      .bindPopup(`<strong>${title}</strong><br/>Lat: ${hotelLat}, Lng: ${hotelLng}`)
      .openPopup();

    if (userLocation) {
      const userPin = L.divIcon({
        className: "custom-map-pin user-pin",
        html: '<div class="pin-dot user-dot"></div>',
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      L.marker([userLocation.lat, userLocation.lng], { icon: userPin })
        .addTo(map)
        .bindPopup("<strong>Your Current Location</strong>");

      L.polyline(
        [
          [userLocation.lat, userLocation.lng],
          [hotelLat, hotelLng],
        ],
        { color: "#347fb5", weight: 3, dashArray: "6, 8" }
      ).addTo(map);

      const bounds = L.latLngBounds([
        [hotelLat, hotelLng],
        [userLocation.lat, userLocation.lng],
      ]);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
      hotelMarker.openPopup();
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [hotelLat, hotelLng, title, userLocation]);

  const distanceKm = userLocation
    ? calculateDistanceKm(userLocation.lat, userLocation.lng, hotelLat, hotelLng)
    : null;

  return (
    <div className="hotel-map-card">
      <div className="hotel-map-header">
        <div>
          <h3>Location Map</h3>
          <p className="geo-status-text">{geoStatus}</p>
        </div>

        <div className="hotel-map-badges">
          {distanceKm !== null && (
            <span className="distance-badge">
              {distanceKm.toFixed(1)} km from you
            </span>
          )}
          <button
            type="button"
            className="refresh-geo-btn"
            onClick={requestUserLocation}
          >
            Refresh My Location
          </button>
        </div>
      </div>

      <div ref={mapContainerRef} className="leaflet-map-box" />

      <div className="map-legend">
        <span>
          <i className="legend-dot hotel" /> Hotel ({hotelLat.toFixed(4)}, {hotelLng.toFixed(4)})
        </span>
        {userLocation && (
          <span>
            <i className="legend-dot user" /> Your Location ({userLocation.lat.toFixed(4)},{" "}
            {userLocation.lng.toFixed(4)})
          </span>
        )}
        <a
          href={`https://www.openstreetmap.org/?mlat=${hotelLat}&mlon=${hotelLng}#map=14/${hotelLat}/${hotelLng}`}
          target="_blank"
          rel="noreferrer"
          className="external-map-link"
        >
          Open in OpenStreetMap &rarr;
        </a>
      </div>
    </div>
  );
}

export default HotelMap;
