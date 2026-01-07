const express = require("express");
const router = express.Router();
const { createEvent, getEvents, markInterested } = require("../controllers/eventController");

// Create Event
router.post("/", createEvent);

// Get All Events
router.get("/", getEvents);

// Mark Interested
router.post("/interested", markInterested);

module.exports = router;
