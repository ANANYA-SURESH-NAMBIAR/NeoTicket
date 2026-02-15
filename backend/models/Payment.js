const mongoose = require("mongoose");


const paymentSchema = new mongoose.Schema(
  {
    booking: { type: mongoose.Schema.Types.ObjectId, ref: "Booking" },
    method: String,
    status: String,
    transactionId: String,
  },
  { timestamps: true },
);

// export default mongoose.model("Payment", paymentSchema);
module.exports = mongoose.model("Payment", paymentSchema);
