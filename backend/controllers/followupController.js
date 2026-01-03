


// const { poolPromise, sql } = require("../models/db");

// // Get accounts
// exports.getAccounts = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool
//       .request()
//       .query("SELECT account_id, account_name FROM Accounts");
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching accounts" });
//   }
// };

// // Create followup
// exports.createFollowup = async (req, res) => {
//   try {
//     const {
//       followup_date,
//       account_id,
//       attn,
//       notes,
//       next_followup_date,
//       no_followup_required
//     } = req.body;

//     const pool = await poolPromise;
//     await pool.request()
//       .input("followup_date", sql.Date, followup_date)
//       .input("account_id", sql.Int, account_id)
//       .input("attn", sql.VarChar(255), attn || null)
//       .input("notes", sql.Text, notes)
//       .input("next_followup_date", sql.Date, next_followup_date || null)
//       .input("no_followup_required", sql.Bit, no_followup_required ? 1 : 0)
//       .query(`
//         INSERT INTO Followups
//         (followup_date, account_id, attn, notes, next_followup_date, no_followup_required)
//         VALUES
//         (@followup_date, @account_id, @attn, @notes, @next_followup_date, @no_followup_required)
//       `);

//     res.json({ message: "Followup saved successfully!" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// exports.getNextFollowupNo = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool
//       .request()
//       .query("SELECT ISNULL(MAX(followup_id), 0) AS maxNo FROM Followups");

//     res.json({ nextFollowupNo: result.recordset[0].maxNo + 1 });
//   } catch (err) {
//     console.error("NEXT FOLLOWUP NO ERROR:", err);
//     res.status(500).json({ message: err.message });
//   }
// };


// exports.getAllFollowups = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request().query(`
//       SELECT 
//         f.followup_id AS FollowupNo,
//         f.followup_date,
//         f.account_id,
//         ISNULL(a.account_name, '') AS account_name,
//         ISNULL(f.attn, '') AS attn,
//         ISNULL(f.notes, '') AS notes,
//         f.next_followup_date,
//         f.no_followup_required
//       FROM Followups f
//       LEFT JOIN Accounts a ON f.account_id = a.account_id
//       ORDER BY f.followup_id DESC
//     `);

//     res.json(result.recordset);
//   } catch (err) {
//     console.error("FETCH FOLLOWUPS ERROR:", err);
//     res.status(500).json({ error: err.message });
//   }
// };







// const { poolPromise, sql } = require("../models/db");

// // Get accounts
// exports.getAccounts = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool
//       .request()
//       .query("SELECT account_id, account_name FROM Accounts");
//     res.json(result.recordset);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching accounts" });
//   }
// };

// // Create followup
// exports.createFollowup = async (req, res) => {
//   try {
//     const {
//       followup_date,
//       account_id,
//       attn,
//       notes,
//       next_followup_date,
//       no_followup_required
//     } = req.body;

//     const pool = await poolPromise;
//     await pool.request()
//       .input("followup_date", sql.Date, followup_date)
//       .input("account_id", sql.Int, account_id)
//       .input("attn", sql.VarChar(255), attn || null)
//       .input("notes", sql.Text, notes)
//       .input("next_followup_date", sql.Date, next_followup_date || null)
//       .input("no_followup_required", sql.Bit, no_followup_required ? 1 : 0)
//       .query(`
//         INSERT INTO Followups
//         (followup_date, account_id, attn, notes, next_followup_date, no_followup_required)
//         VALUES
//         (@followup_date, @account_id, @attn, @notes, @next_followup_date, @no_followup_required)
//       `);

//     res.json({ message: "Followup saved successfully!" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// exports.getNextFollowupNo = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool
//       .request()
//       .query("SELECT ISNULL(MAX(followup_id), 0) AS maxNo FROM Followups");

//     res.json({ nextFollowupNo: result.recordset[0].maxNo + 1 });
//   } catch (err) {
//     console.error("NEXT FOLLOWUP NO ERROR:", err);
//     res.status(500).json({ message: err.message });
//   }
// };


// exports.getAllFollowups = async (req, res) => {
//   try {
//     const pool = await poolPromise;
//     const result = await pool.request().query(`
//       SELECT 
//         f.followup_id AS FollowupNo,
//         f.followup_date,
//         f.account_id,
//         ISNULL(a.account_name, '') AS account_name,
//         ISNULL(f.attn, '') AS attn,
//         ISNULL(f.notes, '') AS notes,
//         f.next_followup_date,
//         f.no_followup_required
//       FROM Followups f
//       LEFT JOIN Accounts a ON f.account_id = a.account_id
//       ORDER BY f.followup_id DESC
//     `);

//     res.json(result.recordset);
//   } catch (err) {
//     console.error("FETCH FOLLOWUPS ERROR:", err);
//     res.status(500).json({ error: err.message });
//   }
// };


// // Update followup
// exports.updateFollowup = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const {
//       followup_date,
//       account_id,
//       attn,
//       notes,
//       next_followup_date,
//       no_followup_required
//     } = req.body;

//     const pool = await poolPromise;

//     // Check if followup exists
//     const existing = await pool.request()
//       .input("id", sql.Int, id)
//       .query("SELECT * FROM Followups WHERE followup_id = @id");

//     if (existing.recordset.length === 0) {
//       return res.status(404).json({ message: "Followup not found" });
//     }

//     // Update followup
//     await pool.request()
//       .input("id", sql.Int, id)
//       .input("followup_date", sql.Date, followup_date)
//       .input("account_id", sql.Int, account_id)
//       .input("attn", sql.VarChar(255), attn || null)
//       .input("notes", sql.Text, notes)
//       .input("next_followup_date", sql.Date, next_followup_date || null)
//       .input("no_followup_required", sql.Bit, no_followup_required ? 1 : 0)
//       .query(`
//         UPDATE Followups
//         SET followup_date = @followup_date,
//             account_id = @account_id,
//             attn = @attn,
//             notes = @notes,
//             next_followup_date = @next_followup_date,
//             no_followup_required = @no_followup_required
//         WHERE followup_id = @id
//       `);

//     res.json({ message: "Followup updated successfully!" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };



// // Get followup by ID
// exports.getFollowupById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const pool = await poolPromise;

//     const result = await pool.request()
//       .input("id", sql.Int, id)
//       .query(`
//         SELECT 
//           f.followup_id AS followup_id,
//           f.followup_date,
//           f.account_id,
//           ISNULL(a.account_name, '') AS account_name,
//           ISNULL(f.attn, '') AS attn,
//           ISNULL(f.notes, '') AS notes,
//           f.next_followup_date,
//           f.no_followup_required
//         FROM Followups f
//         LEFT JOIN Accounts a ON f.account_id = a.account_id
//         WHERE f.followup_id = @id
//       `);

//     if (result.recordset.length === 0) {
//       return res.status(404).json({ message: "Followup not found" });
//     }

//     res.json(result.recordset[0]);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// // Delete followup
// exports.deleteFollowup = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const pool = await poolPromise;

//     const existing = await pool.request()
//       .input("id", sql.Int, id)
//       .query("SELECT * FROM Followups WHERE followup_id = @id");

//     if (existing.recordset.length === 0) {
//       return res.status(404).json({ message: "Followup not found" });
//     }

//     await pool.request()
//       .input("id", sql.Int, id)
//       .query("DELETE FROM Followups WHERE followup_id = @id");

//     res.json({ message: "Followup deleted successfully!" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };



const { poolPromise, sql } = require("../models/db");

// Get accounts
exports.getAccounts = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT account_id, account_name FROM Accounts");
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ message: "Error fetching accounts" });
  }
};

// Create followup
exports.createFollowup = async (req, res) => {
  try {
    const { followup_date, account_id, attn, notes, next_followup_date, no_followup_required } = req.body;
    const pool = await poolPromise;
    await pool.request()
      .input("followup_date", sql.Date, followup_date)
      .input("account_id", sql.Int, account_id)
      .input("attn", sql.VarChar(255), attn || null)
      .input("notes", sql.Text, notes)
      .input("next_followup_date", sql.Date, next_followup_date || null)
      .input("no_followup_required", sql.Bit, no_followup_required ? 1 : 0)
      .query(`
        INSERT INTO Followups (followup_date, account_id, attn, notes, next_followup_date, no_followup_required)
        VALUES (@followup_date, @account_id, @attn, @notes, @next_followup_date, @no_followup_required)
      `);
    res.json({ message: "Followup saved successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get next followup number
exports.getNextFollowupNo = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT ISNULL(MAX(followup_id), 0) AS maxNo FROM Followups");
    res.json({ nextFollowupNo: result.recordset[0].maxNo + 1 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all followups
exports.getAllFollowups = async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query(`
      SELECT f.followup_id, f.followup_date, f.account_id,
             ISNULL(a.account_name,'') AS account_name,
             ISNULL(f.attn,'') AS attn,
             ISNULL(f.notes,'') AS notes,
             f.next_followup_date, f.no_followup_required
      FROM Followups f
      LEFT JOIN Accounts a ON f.account_id = a.account_id
      ORDER BY f.followup_id DESC
    `);
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get followup by ID
exports.getFollowupById = async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await poolPromise;
    const result = await pool.request()
      .input("id", sql.Int, id)
      .query(`
        SELECT f.followup_id, f.followup_date, f.account_id,
               ISNULL(a.account_name,'') AS account_name,
               ISNULL(f.attn,'') AS attn,
               ISNULL(f.notes,'') AS notes,
               f.next_followup_date, f.no_followup_required
        FROM Followups f
        LEFT JOIN Accounts a ON f.account_id = a.account_id
        WHERE f.followup_id = @id
      `);

    if (result.recordset.length === 0) return res.status(404).json({ message: "Followup not found" });

    res.json(result.recordset[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update followup
exports.updateFollowup = async (req, res) => {
  try {
    const { id } = req.params;
    const { followup_date, account_id, attn, notes, next_followup_date, no_followup_required } = req.body;
    const pool = await poolPromise;

    const existing = await pool.request()
      .input("id", sql.Int, id)
      .query("SELECT * FROM Followups WHERE followup_id = @id");
    if (existing.recordset.length === 0) return res.status(404).json({ message: "Followup not found" });

    await pool.request()
      .input("id", sql.Int, id)
      .input("followup_date", sql.Date, followup_date)
      .input("account_id", sql.Int, account_id)
      .input("attn", sql.VarChar(255), attn || null)
      .input("notes", sql.Text, notes)
      .input("next_followup_date", sql.Date, next_followup_date || null)
      .input("no_followup_required", sql.Bit, no_followup_required ? 1 : 0)
      .query(`
        UPDATE Followups
        SET followup_date=@followup_date, account_id=@account_id,
            attn=@attn, notes=@notes,
            next_followup_date=@next_followup_date,
            no_followup_required=@no_followup_required
        WHERE followup_id=@id
      `);

    res.json({ message: "Followup updated successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete followup
exports.deleteFollowup = async (req, res) => {
  try {
    const { id } = req.params;
    const pool = await poolPromise;
    const existing = await pool.request()
      .input("id", sql.Int, id)
      .query("SELECT * FROM Followups WHERE followup_id=@id");

    if (existing.recordset.length === 0) return res.status(404).json({ message: "Followup not found" });

    await pool.request()
      .input("id", sql.Int, id)
      .query("DELETE FROM Followups WHERE followup_id=@id");

    res.json({ message: "Followup deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
