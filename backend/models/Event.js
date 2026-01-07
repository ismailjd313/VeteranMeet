const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  type: {
    type: String,
    required: true // e.g., Public Talk, Plantation Drive
  },

  city: {
    type: String,
    required: true
  },

  hobbies: {
    type: [String],
    default: []
  },

  stars: {
    type: Number,
    required: true,
    max: 5000
  },

  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  interestedVeterans: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "User",
    default: []
  },

  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Event", eventSchema);
