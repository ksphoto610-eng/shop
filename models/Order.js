const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    productName: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      default: "General",
    },
    size: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    paymentId: {
      type: String,
      required: false,
    },
    paymentProof: {
      type: String,
      required: false,
    },
    paymentProofName: {
      type: String,
      required: false,
    },
    paymentMethod: {
      type: String,
      required: false,
    },
    status: {
      type: String,
      default: "Paid",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
