// Base URL of the Express backend server
export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

// Builds a full image URL for paths saved on the backend (/uploads/...)
export function getHotelImageUrl(imagePath) {
  if (!imagePath) {
    return "/Staycation-logo.png";
  }
  if (imagePath.startsWith("http") || imagePath.startsWith("blob:")) {
    return imagePath;
  }
  return `${API_BASE_URL}${imagePath}`;
}
