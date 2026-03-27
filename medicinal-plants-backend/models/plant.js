const mongoose = require('mongoose');

module.exports = mongoose.model('Plant', new mongoose.Schema({
  commonName:     String,
  scientificName: String,
  family:         String,
  category:       String,
  region:         String,
  description:    String,
  imageUrl:       String,
  tags:           [String],
  createdAt:      { type: Date, default: Date.now }
}));