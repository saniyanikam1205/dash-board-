
const LevelModel = require("../models/levelModel");

exports.createLevel = async (req, res) => {
  const { levelName, IsAdd, IsEdit, IsDelete, IsPrint} = req.body;

  if (!levelName || !levelName.trim()) {
    return res.status(400).json({ error: "Level name is required" });
  }

  try {
    const level = await LevelModel.create({ levelName, IsAdd, IsEdit, IsDelete, IsPrint });
    res.status(201).json({ message: "Level created!", level });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: err.message || "Error creating level" });
  }
};

exports.getAllLevels = async (req, res) => {
  try {
    const levels = await LevelModel.getAll();
    res.json(levels);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error fetching levels" });
  }
};
