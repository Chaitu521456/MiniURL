const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
  shortCode: { type: String, unique: true },
  originalUrl: String,
  expiryDate: Date,
  clicks: { type: Number, default: 0 }
});

module.exports = mongoose.model("Url", urlSchema);
