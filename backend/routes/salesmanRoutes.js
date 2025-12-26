

const express = require("express");
const router = express.Router();
const salesmanController = require("../controllers/salesmanController");

// Create a new salesman
router.post("/", salesmanController.createSalesman);

// Get all salesmen
router.get("/", salesmanController.getAllSalesmen);

// Update a salesman by ID
router.put("/:id", salesmanController.updateSalesman);

// Delete a salesman by ID
router.delete("/:id", salesmanController.deleteSalesman);

module.exports = router;
