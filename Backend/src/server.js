const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const pool = require("./config/db");
const hotelRoutes = require("./routes/hotelsRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded images from Backend/uploads
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Hotel CRUD API routes
app.use("/api/hotels", hotelRoutes);

app.get("/", (req, res) => {
  res.send("Staycation Backend is Running!");
});

// Handle Multer and general upload/route errors cleanly as JSON
app.use((err, req, res, next) => {
  if (err) {
    console.error("Server Error:", err.message);
    return res.status(400).json({
      message: err.message || "Bad request",
    });
  }
  next();
});

const PORT = process.env.PORT || 5000;

// Ensure hotels table exists and start server
const startServer = async () => {
  try {
    await pool.query(`
  CREATE TABLE IF NOT EXISTS hotels (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image_path TEXT NOT NULL,
    image_public_id TEXT,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`);

    await pool.query(`
  ALTER TABLE hotels
  ADD COLUMN IF NOT EXISTS image_public_id TEXT
`);
    console.log("PostgreSQL Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("PostgreSQL Connection Failed:", error.message);
    process.exit(1);
  }
};

startServer();
