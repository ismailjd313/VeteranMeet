const express = require("express");
const router = express.Router();
const { followVeteran } = require("../controllers/followController");

router.post("/", followVeteran);

module.exports = router;
