const express = require("express");
const Classroom = require("../models/Classroom");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const generateClassCode = () =>
  Math.random().toString(36).substring(2, 8).toUpperCase();

//  Create Classroom
router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Class name required" });
    }

    let classCode;
    let exists = true;

    while (exists) {
      classCode = generateClassCode();
      exists = await Classroom.findOne({ classCode });
    }

    const classroom = await Classroom.create({
      name,
      description,
      classCode,
      teacher: req.session.userId,
      students: []
    });

    res.status(201).json({
      message: "Classroom created",
      classroom
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});



module.exports = router;
