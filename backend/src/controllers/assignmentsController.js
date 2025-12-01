const Assignment = require("../models/Assignment");

// GET ALL ASSIGNMENTS
exports.getAssignments = async (req, res) => {
  try {
    const data = await Assignment.find({}, "title description difficulty");
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// GET ONE ASSIGNMENT BY ID
exports.getAssignmentById = async (req, res) => {
  try {
    const id = req.params.id;
    const data = await Assignment.findById(id);
    if (!data) return res.status(404).json({ error: "Not found" });

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
