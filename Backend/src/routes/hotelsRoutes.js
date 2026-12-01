
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { addHotel,getHotels,updateHotel,deleteHotel } = require("../controllers/hotelController");

// Add hotel with image
router.post("/", upload.single("image"), addHotel);

//get hotel details
router.get("/", getHotels); 

// Update hotel (image is optional)
router.put("/:id", upload.single("image"), updateHotel);

// Delete hotel
router.delete("/:id", deleteHotel);

module.exports = router;
