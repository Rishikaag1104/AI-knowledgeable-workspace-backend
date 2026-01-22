const mongoose = require("mongoose");

const documentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    fileName: {
      type: String,
    },
    status: {
      type: String,
      default: "uploaded",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Document", documentSchema);
