const pool = require("../config/db");
const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");
const fs = require("fs");
const path = require("path");

// Upload image buffer directly to Cloudinary
const uploadToCloudinary = async (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "staycation/hotels",
        resource_type: "image",
      },
      (error, result) => {
        if (error) {
          reject(error);
        } else {
          resolve(result);
        }
      }
    );

    Readable.from([buffer]).pipe(uploadStream);
  });
};

// Delete image from Cloudinary
const deleteCloudinaryImage = async (publicId) => {
  if (!publicId) return;

  try {
    await cloudinary.uploader.destroy(publicId);
  } catch (error) {
    console.error("Cloudinary deletion error:", error.message);
  }
};

// Delete old local images (for records created before Cloudinary)
const deleteLocalImage = async (imagePath) => {
  if (!imagePath) return;

  if (
    !imagePath.startsWith("/uploads/") ||
    imagePath.startsWith("/uploads/seed/")
  ) {
    return;
  }

  const filename = path.basename(imagePath);
  const fullPath = path.join(__dirname, "../../uploads", filename);

  try {
    await fs.promises.unlink(fullPath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Local image deletion error:", error.message);
    }
  }
};



// Helper: validate hotel input fields consistently for Add and Edit
const validateHotelFields = ({ title, description, latitude, longitude, price }) => {
  const cleanTitle = typeof title === "string" ? title.trim() : "";
  const cleanDescription = typeof description === "string" ? description.trim() : "";

  if (cleanTitle.length < 3) {
    return { error: "Hotel title must be at least 3 characters long" };
  }

  if (cleanDescription.length < 10) {
    return { error: "Hotel description must be at least 10 characters long" };
  }

  const parsedLat = Number(latitude);
  if (latitude === undefined || latitude === "" || Number.isNaN(parsedLat) || parsedLat < -90 || parsedLat > 90) {
    return { error: "Latitude must be a valid number between -90 and 90" };
  }

  const parsedLng = Number(longitude);
  if (longitude === undefined || longitude === "" || Number.isNaN(parsedLng) || parsedLng < -180 || parsedLng > 180) {
    return { error: "Longitude must be a valid number between -180 and 180" };
  }

  const parsedPrice = Number(price);
  if (price === undefined || price === "" || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
    return { error: "Price must be a valid number greater than 0" };
  }

  return {
    data: {
      title: cleanTitle,
      description: cleanDescription,
      latitude: parsedLat,
      longitude: parsedLng,
      price: parsedPrice,
    },
  };
};

// POST /api/hotels - Add a new hotel

const addHotel = async (req, res) => {
  let uploadedImage = null;

  try {
    const { title, description, latitude, longitude, price } = req.body || {};

    if (!req.file) {
      return res.status(400).json({
        message: "Hotel image is required",
      });
    }

    const validation = validateHotelFields({
      title,
      description,
      latitude,
      longitude,
      price,
    });

    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }

    const { data } = validation;

    // Upload image to Cloudinary
    uploadedImage = await uploadToCloudinary(req.file.buffer);

    // Save hotel details and Cloudinary image information
    const result = await pool.query(
      `INSERT INTO hotels
       (title, description, image_path, image_public_id, latitude, longitude, price)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        data.title,
        data.description,
        uploadedImage.secure_url,
        uploadedImage.public_id,
        data.latitude,
        data.longitude,
        data.price,
      ]
    );

    res.status(201).json({
      message: "Hotel added successfully",
      hotel: result.rows[0],
    });
  } catch (error) {
    // Remove uploaded image if database insertion fails
    if (uploadedImage) {
      await deleteCloudinaryImage(uploadedImage.public_id);
    }

    console.error("Add Hotel Error:", error);

    res.status(500).json({
      message: error.message || "Failed to add hotel",
    });
  }
};


// GET /api/hotels - Fetch hotels with search, price range filter, and offset/limit pagination
const getHotels = async (req, res) => {
  try {
    const {
      search,
      minPrice,
      maxPrice,
      page = 1,
      limit = 6,
      offset,
    } = req.query;

    let query = "SELECT * FROM hotels WHERE 1=1";
    let countQuery = "SELECT COUNT(*) FROM hotels WHERE 1=1";
    const values = [];

    if (search && search.trim() !== "") {
      values.push(`%${search.trim()}%`);
      query += ` AND title ILIKE $${values.length}`;
      countQuery += ` AND title ILIKE $${values.length}`;
    }

    if (minPrice !== undefined && minPrice !== "" && !Number.isNaN(Number(minPrice))) {
      values.push(Number(minPrice));
      query += ` AND price >= $${values.length}`;
      countQuery += ` AND price >= $${values.length}`;
    }

    if (maxPrice !== undefined && maxPrice !== "" && !Number.isNaN(Number(maxPrice))) {
      values.push(Number(maxPrice));
      query += ` AND price <= $${values.length}`;
      countQuery += ` AND price <= $${values.length}`;
    }

    const countResult = await pool.query(countQuery, values);
    const totalHotels = Number(countResult.rows[0].count);

    const parsedLimit = Math.max(1, Math.min(50, Number(limit) || 6));

    // Support both offset-based pagination (PDF requirement) and page-based pagination
    let parsedOffset;
    let currentPage;
    if (offset !== undefined && offset !== "" && !Number.isNaN(Number(offset))) {
      parsedOffset = Math.max(0, Number(offset));
      currentPage = Math.floor(parsedOffset / parsedLimit) + 1;
    } else {
      currentPage = Math.max(1, Number(page) || 1);
      parsedOffset = (currentPage - 1) * parsedLimit;
    }

    const dataValues = [...values, parsedLimit, parsedOffset];
    query += ` ORDER BY created_at DESC, id DESC LIMIT $${dataValues.length - 1} OFFSET $${dataValues.length}`;

    const result = await pool.query(query, dataValues);

    res.status(200).json({
      hotels: result.rows,
      pagination: {
        totalHotels,
        currentPage,
        totalPages: Math.max(1, Math.ceil(totalHotels / parsedLimit)),
        limit: parsedLimit,
        offset: parsedOffset,
      },
    });
  } catch (error) {
    console.error("Get Hotels Error:", error);
    res.status(500).json({
      message: "Failed to fetch hotels",
    });
  }
};

// GET /api/hotels/:id - Fetch single hotel details
const getHotelById = async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid hotel ID" });
    }

    const result = await pool.query("SELECT * FROM hotels WHERE id = $1", [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    res.status(200).json({ hotel: result.rows[0] });
  } catch (error) {
    console.error("Get Hotel By ID Error:", error);
    res.status(500).json({ message: "Failed to fetch hotel details" });
  }
};


const updateHotel = async (req, res) => {
  let uploadedImage = null;

  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid hotel ID" });
    }

    const existing = await pool.query(
      "SELECT * FROM hotels WHERE id = $1",
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    const oldHotel = existing.rows[0];
    const { title, description, latitude, longitude, price } = req.body || {};

    const validation = validateHotelFields({
      title: title !== undefined ? title : oldHotel.title,
      description: description !== undefined ? description : oldHotel.description,
      latitude: latitude !== undefined ? latitude : oldHotel.latitude,
      longitude: longitude !== undefined ? longitude : oldHotel.longitude,
      price: price !== undefined ? price : oldHotel.price,
    });

    if (validation.error) {
      return res.status(400).json({ message: validation.error });
    }

    const { data } = validation;

    // Upload new image only if the user selected one
    if (req.file) {
      uploadedImage = await uploadToCloudinary(req.file.buffer);
    }

    const finalImagePath = uploadedImage
      ? uploadedImage.secure_url
      : oldHotel.image_path;

    const finalPublicId = uploadedImage
      ? uploadedImage.public_id
      : oldHotel.image_public_id;

    const result = await pool.query(
      `UPDATE hotels
       SET title = $1,
           description = $2,
           image_path = $3,
           image_public_id = $4,
           latitude = $5,
           longitude = $6,
           price = $7
       WHERE id = $8
       RETURNING *`,
      [
        data.title,
        data.description,
        finalImagePath,
        finalPublicId,
        data.latitude,
        data.longitude,
        data.price,
        id,
      ]
    );

    // Delete previous image after successful database update
    if (uploadedImage) {
      if (oldHotel.image_public_id) {
        await deleteCloudinaryImage(oldHotel.image_public_id);
      } else {
        await deleteLocalImage(oldHotel.image_path);
      }
    }

    res.status(200).json({
      message: "Hotel updated successfully",
      hotel: result.rows[0],
    });
  } catch (error) {
    // Clean up newly uploaded image if update fails
    if (uploadedImage) {
      await deleteCloudinaryImage(uploadedImage.public_id);
    }

    console.error("Update Hotel Error:", error);

    res.status(500).json({
      message: "Failed to update hotel",
    });
  }
};


// DELETE /api/hotels/:id - Delete hotel and optionally its local uploaded image

const deleteHotel = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid hotel ID" });
    }

    const existing = await pool.query(
      "SELECT * FROM hotels WHERE id = $1",
      [id]
    );

    if (existing.rows.length === 0) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    const hotel = existing.rows[0];

    await pool.query("DELETE FROM hotels WHERE id = $1", [id]);

    // Delete the associated image
    if (hotel.image_public_id) {
      await deleteCloudinaryImage(hotel.image_public_id);
    } else {
      await deleteLocalImage(hotel.image_path);
    }

    res.status(200).json({
      message: "Hotel deleted successfully",
      deletedId: id,
    });
  } catch (error) {
    console.error("Delete Hotel Error:", error);

    res.status(500).json({
      message: "Failed to delete hotel",
    });
  }
};


module.exports = {
  addHotel,
  getHotels,
  getHotelById,
  updateHotel,
  deleteHotel,
};
