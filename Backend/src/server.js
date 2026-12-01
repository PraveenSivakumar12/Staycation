
const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const pool = require("./config/db");

const app = express();


app.use(cors());
app.use(express.json());
const hotelRoutes = require("./routes/hotelsRoutes");
app.use("/api/hotels", hotelRoutes);
// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

app.get("/", (req, res) => {
  res.send("Staycation Backend is Running!");
});

const PORT = process.env.PORT || 5000;

// Test PostgreSQL connection before starting server
pool.query("SELECT NOW()")
  .then(() => {
    console.log("PostgreSQL Connected Successfully");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("PostgreSQL Connection Failed:", error.message);
    process.exit(1);
  });
