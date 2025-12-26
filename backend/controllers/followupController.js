
// const { poolPromise, sql } = require("../models/db");

// // Fetch all accounts for dropdown
// exports.getAccounts = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request().query("SELECT account_id, account_name FROM Accounts");
//     res.json(result.recordset);
//   } catch (err) {
//     console.error("Get Accounts Error:", err);
//     res.status(500).json({ message: "Error fetching accounts" });
//   }
// };

// // Create followup

// exports.createFollowup = async (req, res) => {
//   try {
//     console.log("Request Body:", req.body);

//     const { followup_date, account_id, attn, notes, next_followup_date, no_followup_required } = req.body;

//     const pool = await poolPromise;

//     await pool.request()
//       .input("followup_date", sql.Date, followup_date)
//       .input("account_id", sql.Int, account_id)
//       .input("attn", sql.VarChar(255), attn || null)
//       .input("notes", sql.Text, notes || null)
//       .input("next_followup_date", sql.Date, next_followup_date)
//       .input("no_followup_required", sql.Bit, no_followup_required ? 1 : 0)
//       .query(`
//         INSERT INTO Followups 
//         (followup_date, account_id, attn, notes, next_followup_date, no_followup_required) 
//         VALUES (@followup_date, @account_id, @attn, @notes, @next_followup_date, @no_followup_required)
//       `);

//     res.json({ message: "Followup saved successfully!" });
//   } catch (err) {
//     console.error("Create Followup Error:", err);
//     res.status(500).json({ message: err.message || "Error saving followup" });
//   }
// };

// // Get next followup number


// exports.getNextFollowupNo = async (req, res) => {
//   try {
//     const pool = await poolPromise;

//     const result = await pool.request().query(`
//       SELECT ISNULL(MAX(FollowupNo), 0) AS maxNo FROM Followups
//     `);

//     const nextNo = result.recordset[0].maxNo + 1;

//     res.json({ nextFollowupNo: nextNo });
//   } catch (err) {
//     console.error("Next followup error:", err);
//     res.status(500).json({ message: "Failed to get next followup number" });
//   }
// };


// exports.getAllFollowups = async (req, res) => {
//   try {
//     const pool = await poolPromise;

//     const result = await pool.request().query(`
//       SELECT 
//         FollowupNo,
//         followup_date,
//         account_id,
//         attn,
//         notes,
//         next_followup_date,
//         no_followup_required
//       FROM Followups
//       ORDER BY FollowupNo DESC
//     `);

//     res.json(result.recordset);
//   } catch (err) {
//     console.error("❌ getAllFollowups error:", err);
//     res.status(500).json({ message: err.message });
//   }
// };




const { poolPromise, sql } = require("../models/db");

// Get accounts
exports.getAccounts = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .query("SELECT account_id, account_name FROM Accounts");
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ message: "Error fetching accounts" });
  }
};

// Create followup
exports.createFollowup = async (req, res) => {
  try {
    const {
      followup_date,
      account_id,
      attn,
      notes,
      next_followup_date,
      no_followup_required
    } = req.body;

    const pool = await poolPromise;
    await pool.request()
      .input("followup_date", sql.Date, followup_date)
      .input("account_id", sql.Int, account_id)
      .input("attn", sql.VarChar(255), attn || null)
      .input("notes", sql.Text, notes)
      .input("next_followup_date", sql.Date, next_followup_date || null)
      .input("no_followup_required", sql.Bit, no_followup_required ? 1 : 0)
      .query(`
        INSERT INTO Followups
        (followup_date, account_id, attn, notes, next_followup_date, no_followup_required)
        VALUES
        (@followup_date, @account_id, @attn, @notes, @next_followup_date, @no_followup_required)
      `);

    res.json({ message: "Followup saved successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Next followup number
exports.getNextFollowupNo = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool
      .request()
      .query("SELECT ISNULL(MAX(FollowupNo),0) AS maxNo FROM Followups");

    res.json({ nextFollowupNo: result.recordset[0].maxNo + 1 });
  } catch (err) {
    res.status(500).json({ message: "Error getting followup number" });
  }
};
