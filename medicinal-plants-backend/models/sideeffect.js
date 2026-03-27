const mongoose = require('mongoose');

module.exports = mongoose.model('SideEffect', new mongoose.Schema({
  plantId:     mongoose.Schema.Types.ObjectId,
  severity:    String,
  description: String,
  precaution:  String
}));