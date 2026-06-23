const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const Order = require("../models/Order");

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });

// GET all orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

// POST create new order
router.post("/", upload.single("paymentProofImage"), async (req, res) => {
  try {
    const {
      customerName,
      phone,
      productName,
      size,
      price,
      address,
      paymentId,
      paymentProofName,
      paymentMethod,
      status,
      userId,
      category,
    } = req.body;

    // Use uploaded file path if available
    const paymentProof = req.file ? `/uploads/${req.file.filename}` : req.body.paymentProof || "";

    const newOrder = new Order({
      customerName,
      phone,
      productName,
      size: size || "N/A",
      price,
      address,
      paymentId: paymentId || "",
      paymentProof: paymentProof,
      paymentProofName: paymentProofName || "",
      paymentMethod: paymentMethod || "Direct Order",
      status: status || "Paid",
      userId: userId ? userId : null,
      category: category || "General",
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error("Order creation error:", error.message, error);
    res.status(500).json({ message: "Error creating order", error: error.message });
  }
});

// PATCH approve order
router.patch("/:id/approve", async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: "Confirmed" },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: "Error approving order" });
  }
});

// DELETE order
router.delete("/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);

    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting order" });
  }
});

module.exports = router;
