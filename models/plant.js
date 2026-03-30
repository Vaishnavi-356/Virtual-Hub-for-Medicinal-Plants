const mongoose = require("mongoose");

const plantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  uses: String,
  description: String,
  location: String
});

module.exports = mongoose.model("Plant", plantSchema);