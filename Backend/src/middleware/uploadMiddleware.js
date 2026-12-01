
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");

// Location where images will be stored
const uploadPath = path.join(__dirname, "../../uploads");

// Create folder if it doesn't exist
fs.mkdirSync(uploadPath, { recursive: true });

// Configure image storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() + "-" + crypto.randomUUID() +
      path.extname(file.originalname);

    cb(null, uniqueName);
  }
});

// Allow only image files
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and WebP images are allowed"));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

module.exports = upload;
