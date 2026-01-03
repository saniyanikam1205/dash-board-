const Menu = require("../models/menuModel");

exports.getMenu = async (req, res) => {
  try {
    const menu = await Menu.getAll();
    res.json(menu);
  } catch (err) {
    console.error("Error fetching menu:", err.message);
    res.status(500).json({ error: err.message });
  }
};


