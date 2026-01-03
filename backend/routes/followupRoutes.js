// const express = require("express");
// const router = express.Router();
// const followupController = require("../controllers/followupController");

// // Get accounts for dropdown
// router.get("/accounts", followupController.getAccounts);

// // Create followup
// router.post("/", followupController.createFollowup);

// module.exports = router;



// const express = require("express");
// const router = express.Router();
// const followupController = require("../controllers/followupController");

// // Get accounts for dropdown
// router.get("/accounts", followupController.getAccounts);

// // Get next followup number (new)
// router.get("/next", followupController.getNextFollowupNo);

// // Create followup
// router.post("/", followupController.createFollowup);

// module.exports = router;




// const express = require("express");
// const router = express.Router();
// const followupController = require("../controllers/followupController");

// // Get accounts for dropdown
// router.get("/accounts", followupController.getAccounts);

// // Get next followup number
// router.get("/next", followupController.getNextFollowupNo);

// // Create followup
// router.post("/", followupController.createFollowup);



// module.exports = router;



// const express = require("express");
// const router = express.Router();
// const followupController = require("../controllers/followupController");

// router.get("/accounts", followupController.getAccounts);
// router.get("/next", followupController.getNextFollowupNo);
// router.post("/", followupController.createFollowup);

// router.get("/", followupController.getAllFollowups); // <--- THIS WAS MISSING

// module.exports = router;





// const express = require("express");
// const router = express.Router();
// const followupController = require("../controllers/followupController");

// // GET all followups
// router.get("/", followupController.getAllFollowups);

// // GET accounts list
// router.get("/accounts", followupController.getAccounts);

// // GET next followup number
// router.get("/next", followupController.getNextFollowupNo);

// // POST new followup
// router.post("/", followupController.createFollowup);
// router.put("/:id", followupController.updateFollowup);
// router.get("/:id", followupController.getFollowupById);
// router.delete("/:id", followupController.deleteFollowup);



// module.exports = router;




const express = require("express");
const router = express.Router();
const followupController = require("../controllers/followupController");

router.get("/", followupController.getAllFollowups);
router.get("/accounts", followupController.getAccounts);
router.get("/next", followupController.getNextFollowupNo);
router.get("/:id", followupController.getFollowupById);

router.post("/", followupController.createFollowup);
router.put("/:id", followupController.updateFollowup);
router.delete("/:id", followupController.deleteFollowup);

module.exports = router;
