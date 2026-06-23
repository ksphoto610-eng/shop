const express = require("express");
const router = express.Router();
const StudioInfo = require("../models/StudioInfo");

// GET studio info settings
router.get("/", async (req, res) => {
  try {
    let info = await StudioInfo.findOne();
    if (!info) {
      // Return default values if not configured yet
      info = {
        description: "Beautiful photo frames, canvas prints, and digital art for your home and office. High quality printing with fast delivery!",
        image: "",
      };
    }
    res.json(info);
  } catch (error) {
    res.status(500).json({ message: "Error fetching studio information" });
  }
});

// POST save / update studio info settings
router.post("/", async (req, res) => {
  try {
    const { description, image } = req.body;

    if (!description) {
      return res.status(400).json({ message: "Description is required" });
    }

    let info = await StudioInfo.findOne();

    if (info) {
      info.description = description;
      info.image = image || "";
      await info.save();
    } else {
      info = new StudioInfo({
        description,
        image: image || "",
      });
      await info.save();
    }

    res.json(info);
  } catch (error) {
    res.status(500).json({ message: "Error saving studio information" });
  }
});

module.exports = router;
