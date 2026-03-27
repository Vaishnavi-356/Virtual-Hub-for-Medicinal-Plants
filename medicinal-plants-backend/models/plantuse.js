const mongoose = require('mongoose');

module.exports = mongoose.model('PlantUse', new mongoose.Schema({
  plantId:     mongoose.Schema.Types.ObjectId,
  useType:     String,
  description: String,
  howToUse:    String
}));