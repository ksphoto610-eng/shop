const mongoose = require("mongoose");

const studioInfoSchema = new mongoose.Schema(
  {
    description: {
      type: String,
      required: true,
    },
    image: {
      type: String, // base64 representation of the banner image
      default: "",
    },
  },
  { timestamps: true }
);

const StudioInfo = mongoose.model("StudioInfo", studioInfoSchema);

module.exports = StudioInfo;
