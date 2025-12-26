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



const express = require("express");
const router = express.Router();
const followupController = require("../controllers/followupController");

router.get("/accounts", followupController.getAccounts);
router.get("/next", followupController.getNextFollowupNo);
router.post("/", followupController.createFollowup);

module.exports = router;
