const mongoose = require("mongoose");

const seatSchema = new mongoose.Schema({
  screen: { type: mongoose.Schema.Types.ObjectId, ref: "Screen" },
  seat_number: String,
  seat_type: String,
  price: Number,
});

module.exports = mongoose.model("Seat", seatSchema);
