


//thses is correct

// const Salesman = require("../models/salesmanModel");

// // CREATE
// exports.createSalesman = async (req, res) => {
//   try {
//     await Salesman.create(req.body);
//     res.status(201).send("Salesman added successfully");
//   } catch (err) {
//     console.error("Error adding salesman:", err.message);
//     res.status(500).send(err.message);
//   }
// };

// // READ ALL
// exports.getAllSalesmen = async (req, res) => {
//   try {
//     const salesmen = await Salesman.getAll();
//     res.json(salesmen);
//   } catch (err) {
//     console.error("Error fetching salesmen:", err.message);
//     res.status(500).send(err.message);
//   }
// };

// // UPDATE
// exports.updateSalesman = async (req, res) => {
//   try {
//     await Salesman.update(req.params.id, req.body);
//     res.send("Salesman updated successfully");
//   } catch (err) {
//     console.error("Error updating salesman:", err.message);
//     res.status(500).send(err.message);
//   }
// };

// // DELETE
// exports.deleteSalesman = async (req, res) => {
//   try {
//     await Salesman.delete(req.params.id);
//     res.send("Salesman deleted successfully");
//   } catch (err) {
//     console.error("Error deleting salesman:", err.message);
//     res.status(500).send(err.message);
//   }
// };






const Salesman = require("../models/salesmanModel");
const Level = require("../models/levelModel"); // Make sure levelModel exists and exports updatePermissions

// CREATE
exports.createSalesman = async (req, res) => {
  try {
    const { levelId, permissions } = req.body;

    // 1️⃣ Save salesman
    await Salesman.create(req.body);

    // 2️⃣ Update level permissions if provided
    if (levelId && permissions) {
      await Level.updatePermissions(levelId, permissions);
    }

    res.status(201).send("Salesman added successfully");
  } catch (err) {
    console.error("Error adding salesman:", err.message);
    res.status(500).send(err.message);
  }
};

// READ ALL
exports.getAllSalesmen = async (req, res) => {
  try {
    const salesmen = await Salesman.getAll();
    res.json(salesmen);
  } catch (err) {
    console.error("Error fetching salesmen:", err.message);
    res.status(500).send(err.message);
  }
};

// UPDATE
exports.updateSalesman = async (req, res) => {
  try {
    const { permissions, levelId, ...salesmanData } = req.body;

    // 1️⃣ Update salesman
    await Salesman.update(req.params.id, salesmanData);

    // 2️⃣ Update level permissions if provided
    if (levelId && permissions) {
      await Level.updatePermissions(levelId, permissions);
    }

    res.send("Salesman updated successfully");
  } catch (err) {
    console.error("Error updating salesman:", err.message);
    res.status(500).send(err.message);
  }
};

// DELETE
exports.deleteSalesman = async (req, res) => {
  try {
    await Salesman.delete(req.params.id);
    res.send("Salesman deleted successfully");
  } catch (err) {
    console.error("Error deleting salesman:", err.message);
    res.status(500).send(err.message);
  }
};
