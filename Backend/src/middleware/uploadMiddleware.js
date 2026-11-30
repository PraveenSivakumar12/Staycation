const multer = require("multer");

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPG, PNG and WEBP images are allowed!"));
  }
};

const upload = multer({
  storage: storage,

  limits: {
    files: 7,
    fileSize: 5 * 1024 * 1024
  },

  fileFilter: fileFilter
});

module.exports = upload;