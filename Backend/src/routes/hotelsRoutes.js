const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const {
  addHotel,
  getHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
} = require("../controllers/hotelController");

// Add hotel with image
router.post("/", upload.single("image"), addHotel);

// Get paginated & filtered hotels list
router.get("/", getHotels);

// Get single hotel by ID (for detail page)
router.get("/:id", getHotelById);

// Update hotel (image is optional)
router.put("/:id", upload.single("image"), updateHotel);

// Delete hotel
router.delete("/:id", deleteHotel);

module.exports = router;
