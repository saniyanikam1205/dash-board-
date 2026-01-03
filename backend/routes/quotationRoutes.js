

// const express = require("express");
// const router = express.Router();
// const quotationController = require("../controllers/quotationController");

// router.get("/", quotationController.getAllQuotations);
// router.get("/:id", quotationController.getQuotationById);
// router.post("/", quotationController.createQuotation);

// module.exports = router;



// const express = require("express");
// const router = express.Router();
// const quotationController = require("../controllers/quotationController");




// router.get("/api/customers/list", quotationController.getAllCustomers);
// router.get("/api/attns/list", quotationController.getAllAttns);



// router.get("/", quotationController.getAllQuotations);
// router.get("/:id", quotationController.getQuotationById);
// router.post("/", quotationController.createQuotation);


// module.exports = router;



const express = require("express");
const router = express.Router();
const quotationController = require("../controllers/quotationController");

// Customers & Attns
router.get("/api/customers/list", quotationController.getAllCustomers);
router.get("/api/attns/list", quotationController.getAllAttns);

// Quotations
router.get("/", quotationController.getAllQuotations);
router.get("/:id", quotationController.getQuotationById);
router.post("/", quotationController.createQuotation);
router.put("/:id", quotationController.updateQuotation);
router.delete("/:id", quotationController.deleteQuotation);

module.exports = router;
