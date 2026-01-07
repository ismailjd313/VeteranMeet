const express = require("express");
const router = express.Router();
const { getProfile, updateProfile } = require("../controllers/veteranController");
const {
  getVeteranById,
  updateVeteran,
  getAllVeterans
} = require("../controllers/veteranController");

// Get profile by ID
router.get("/:id", getProfile);

// Update profile by ID
router.put("/:id", updateProfile);

router.get("/all", getAllVeterans);

module.exports = router;
