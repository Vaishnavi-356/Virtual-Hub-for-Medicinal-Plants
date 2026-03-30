const mongoose = require('mongoose');

module.exports = mongoose.model('Recipe', new mongoose.Schema({
  plantId:     mongoose.Schema.Types.ObjectId,
  title:       String,
  ingredients: [String],
  steps:       [String],
  dosage:      String,
  prepTime:    String,
  warnings:    String
}));