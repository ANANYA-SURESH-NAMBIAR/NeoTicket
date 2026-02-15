const mongoose = require("mongoose");

const showSchema = new mongoose.Schema({
  movie: { type: mongoose.Schema.Types.ObjectId, ref: "Movie" },
  theatre: { type: mongoose.Schema.Types.ObjectId, ref: "Theatre" },
  date: Date,
  time: String,
  price: Number,
});

module.exports = mongoose.model("Show", showSchema);
