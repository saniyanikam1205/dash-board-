

const express = require("express");
const router = express.Router();
const { sql, poolPromise } = require("../models/db");

// GET LEVELS
router.get("/levels", async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request().query("SELECT id, levelName FROM Levels ORDER BY id ASC");
    res.json(result.recordset);
  } catch (err) {
    console.error("Levels fetch error:", err.message);
    res.status(500).send("Error fetching levels");
  }
});

//get branches
router.get("/branches", async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT branchId, branchName FROM Branches ORDER BY branchId ASC");
    res.json(result.recordset);
  } catch (err) {
    console.error("Branches fetch error:", err.message);
    res.status(500).send("Error fetching branches");
  }
});


//get regions
router.get("/regions", async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT id, regionName FROM Regions ORDER BY id ASC");

    res.json(result.recordset);
  } catch (err) {
    console.error("Regions fetch error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

//get manager
router.get("/managers", async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT managerId, managerName FROM Manager ORDER BY managerId ASC");
    res.json(result.recordset);
  } catch (err) {
    console.error("Managers fetch error:", err.message);
    res.status(500).send("Error fetching managers");
  }
});

// GET ACCOUNTS (FOR FOLLOWUP DROPDOWN)
router.get("/accounts", async (req, res) => {
  try {
    const pool = await poolPromise;
    const result = await pool.request()
      .query("SELECT AccountId, AccountName FROM Accounts ORDER BY AccountId ASC");

    res.json(result.recordset); // ⭐ IMPORTANT
  } catch (err) {
    console.error("Accounts fetch error:", err.message);
    res.status(500).send("Error fetching accounts");
  }
});


module.exports = router;
