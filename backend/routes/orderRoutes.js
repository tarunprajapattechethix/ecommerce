const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// Create Order
router.post("/", async (req, res) => {
  try {
    const { userId, items, totalAmount } = req.body;

    const order = await Order.create({
      userId,
      items,
      totalAmount
    });

    res.json({
      message: "Order placed successfully",
      order
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get Orders
router.get("/:userId", async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.params.userId
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});
router.delete("/single/:id", async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);

    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;