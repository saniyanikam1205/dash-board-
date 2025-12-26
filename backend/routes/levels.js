const express = require("express");
const router = express.Router();
const levelsController = require("../controllers/levelsController");

router.post("/", levelsController.createLevel); // Create level
router.get("/", levelsController.getAllLevels);  // Get all levels

module.exports = router;
