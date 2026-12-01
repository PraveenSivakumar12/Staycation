const pool = require("../config/db");

const fs = require("fs");
const path = require("path");

// POST: Add a new hotel
const addHotel = async (req, res) => {
  try {
    const { title, description, latitude, longitude, price } = req.body || {};
    console.log("POST API HIT");
    console.log("Body:", req.body);
    console.log("File:", req.file);

    // Check required fields
    if (!title || !description || !latitude || !longitude || !price) {
      return res.status(400).json({
        message: "All hotel fields are required",
      });
    }

    // Check uploaded image
    if (!req.file) {
      return res.status(400).json({
        message: "Hotel image is required",
      });
    }

    // Store image path in database
    const imagePath = `/uploads/${req.file.filename}`;

    // Insert hotel into PostgreSQL
    const result = await pool.query(
      `INSERT INTO hotels
       (title, description, image_path, latitude, longitude, price)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        title,
        description,
        imagePath,
        Number(latitude),
        Number(longitude),
        Number(price),
      ],
    );

    res.status(201).json({
      message: "Hotel added successfully",
      hotel: result.rows[0],
    });
  } catch (error) {
    console.error("Add Hotel Error:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};



const getHotels = async (req, res) => {
  try {
    const {
      search,
      minPrice,
      maxPrice,
      page = 1,
      limit = 6
    } = req.query;

    let query = "SELECT * FROM hotels WHERE 1=1";
    let countQuery = "SELECT COUNT(*) FROM hotels WHERE 1=1";

    const values = [];

    if (search) {
      values.push(`%${search}%`);
      query += ` AND title ILIKE $${values.length}`;
      countQuery += ` AND title ILIKE $${values.length}`;
    }

    if (minPrice) {
      values.push(Number(minPrice));
      query += ` AND price >= $${values.length}`;
      countQuery += ` AND price >= $${values.length}`;
    }

    if (maxPrice) {
      values.push(Number(maxPrice));
      query += ` AND price <= $${values.length}`;
      countQuery += ` AND price <= $${values.length}`;
    }

    const countResult = await pool.query(countQuery, values);
    const totalHotels = Number(countResult.rows[0].count);

    const offset = (Number(page) - 1) * Number(limit);

    const dataValues = [...values, Number(limit), offset];

    query += ` ORDER BY created_at DESC LIMIT $${dataValues.length - 1} OFFSET $${dataValues.length}`;

    const result = await pool.query(query, dataValues);

    res.status(200).json({
      hotels: result.rows,
      pagination: {
        totalHotels,
        currentPage: Number(page),
        totalPages: Math.ceil(totalHotels / Number(limit)),
        limit: Number(limit)
      }
    });

  } catch (error) {
    console.error("Get Hotels Error:", error);

    res.status(500).json({
      message: "Failed to fetch hotels"
    });
  }
};


const updateHotel = async (req, res) => {
  let newImagePath;

  try {
    const { id } = req.params;
    const { title, description, latitude, longitude, price } = req.body || {};

    // Find existing hotel
    const existing = await pool.query(
      "SELECT * FROM hotels WHERE id = $1",
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({
        message: "Hotel not found"
      });
    }

    const oldHotel = existing.rows[0];

    // Keep old values if a field is not provided
    const updatedTitle = title ?? oldHotel.title;
    const updatedDescription = description ?? oldHotel.description;
    const updatedLatitude = Number(latitude ?? oldHotel.latitude);
    const updatedLongitude = Number(longitude ?? oldHotel.longitude);
    const updatedPrice = Number(price ?? oldHotel.price);

    // Use new image if uploaded; otherwise keep existing image
    newImagePath = req.file
      ? `/uploads/${req.file.filename}`
      : oldHotel.image_path;

    const result = await pool.query(
      `UPDATE hotels
       SET title = $1,
           description = $2,
           image_path = $3,
           latitude = $4,
           longitude = $5,
           price = $6
       WHERE id = $7
       RETURNING *`,
      [
        updatedTitle,
        updatedDescription,
        newImagePath,
        updatedLatitude,
        updatedLongitude,
        updatedPrice,
        id
      ]
    );

    // Delete old image only after successful database update
    if (req.file && oldHotel.image_path) {
      await deleteLocalImage(oldHotel.image_path);
    }

    res.status(200).json({
      message: "Hotel updated successfully",
      hotel: result.rows[0]
    });

  } catch (error) {
    // Remove newly uploaded image if update fails
    if (req.file && newImagePath) {
      await deleteLocalImage(newImagePath);
    }

    console.error("Update Hotel Error:", error);

    res.status(500).json({
      message: "Failed to update hotel"
    });
  }
};



const deleteHotel = async (req, res) => {
  try {
    const { id } = req.params;

    // Find hotel before deleting
    const existing = await pool.query(
      "SELECT * FROM hotels WHERE id = $1",
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({
        message: "Hotel not found"
      });
    }

    const imagePath = existing.rows[0].image_path;

    // Delete hotel record from PostgreSQL
    await pool.query(
      "DELETE FROM hotels WHERE id = $1",
      [id]
    );

    // Delete associated local image
    await deleteLocalImage(imagePath);

    res.status(200).json({
      message: "Hotel deleted successfully"
    });

  } catch (error) {
    console.error("Delete Hotel Error:", error);

    res.status(500).json({
      message: "Failed to delete hotel"
    });
  }
};

module.exports = {
  addHotel,
  getHotels,
  updateHotel,
  deleteHotel
};

const deleteLocalImage = async (imagePath) => {
  if (!imagePath) return;

  const filename = path.basename(imagePath);
  const fullPath = path.join(__dirname, "../../uploads", filename);

  try {
    await fs.promises.unlink(fullPath);
   } catch (error) {
    console.error("Image deletion error:", error.message);
  }
};


