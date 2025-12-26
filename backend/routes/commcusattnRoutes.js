

const express = require("express");
const router = express.Router();
const quotationController = require("../controllers/quotationController");

// GET customers list
router.get("/", quotationController.getAllCustomers);

// GET attns by customer ID
router.get("/attns/", quotationController.getAllAttns);

module.exports = router;


