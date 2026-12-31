
const express = require("express");
const router = express.Router();
const Counter = require("../models/Counter");

// 每次访问页面时，访问次数 +1
router.post("/visit", async (req, res) => {
  try {
    const counter = await Counter.findOneAndUpdate(
      { name: "website" },
      { $inc: { visits: 1 } },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true
      }
    );

    res.json({ visits: counter.visits });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update visits" });
  }
});

// 获取访问次数，不增加计数
router.get("/visits", async (req, res) => {
  try {
    const counter = await Counter.findOne({ name: "website" });

    res.json({ visits: counter?.visits || 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
