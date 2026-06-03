const mongoose = require("mongoose");

const StatsSchema = new mongoose.Schema({
  username: String,
  totalSolved: Number,
  easy: Number,
  medium: Number,
  hard: Number,
});

module.exports = mongoose.model("Stats", StatsSchema);