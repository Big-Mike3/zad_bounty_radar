const mongoose = require("mongoose");

const bountySchema = new mongoose.Schema({
  title: String,
  category: String,
  reward: Number,
  link: String,
  trendingScore: Number
});

module.exports = mongoose.model("Bounty", bountySchema);
