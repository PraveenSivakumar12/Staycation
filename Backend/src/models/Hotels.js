
const mongoose = require("mongoose");

const hotelSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Hotel title is required"],
      trim: true,
      minlength: 3
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: 10
    },

    images: [
      {
        url: {
          type: String,
          required: true
        },
        publicId: {
          type: String,
          required: true
        }
      }
    ],

    location: {
      type: {
        type: String,
        enum: ["Point"],
        default: "Point"
      },
      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator: function (coordinates) {
            return (
              coordinates.length === 2 &&
              coordinates[0] >= -180 &&
              coordinates[0] <= 180 &&
              coordinates[1] >= -90 &&
              coordinates[1] <= 90
            );
          },
          message: "Invalid longitude or latitude"
        }
      }
    },

    price: {
      type: Number,
      required: [true, "Hotel price is required"],
      min: [1, "Price must be greater than zero"]
    }
  },
  {
    timestamps: true
  }
);

hotelSchema.index({ location: "2dsphere" });

const Hotel = mongoose.model("Hotel", hotelSchema);

module.exports = Hotel;
