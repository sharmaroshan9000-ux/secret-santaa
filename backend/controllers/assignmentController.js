
const User = require("../models/User");
const Assignment = require("../models/Assignment");
const generateAssignments = require("../utils/generateAssignments");

// ADMIN GENERATES ASSIGNMENTS
const createAssignments = async (req, res) => {
  try {
    const existingAssignments = await Assignment.countDocuments();

    if (existingAssignments > 0) {
      return res.status(400).json({
        message: "Assignments have already been generated"
      });
    }

    const participants = await User.find({
      role: "participant",
      password: { $ne: null }
    });

    if (participants.length < 2) {
      return res.status(400).json({
        message: "At least 2 registered participants are required"
      });
    }

    const assignments = generateAssignments(participants);

    await Assignment.insertMany(assignments);

    return res.status(201).json({
      message: "Secret Santa assignments generated successfully!",
      totalAssignments: assignments.length
    });

  } catch (error) {
    console.error("Generate Assignment Error:", error);

    return res.status(500).json({
      message: error.message
    });
  }
};


// ADMIN STARTS DRAWING
const startDrawing = async (req, res) => {
  try {
    const assignments = await Assignment.find();

    if (assignments.length === 0) {
      return res.status(400).json({
        message: "Generate assignments first"
      });
    }

    await Assignment.updateMany(
      {},
      { $set: { isDrawingStarted: true } }
    );

    return res.status(200).json({
      message: "Secret Santa drawing has started!"
    });

  } catch (error) {
    console.error("Start Drawing Error:", error);

    return res.status(500).json({
      message: error.message
    });
  }
};


// EXPORT FUNCTIONS

const getMyAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findOne({
      giver: req.user.id
    }).populate("receiver", "name");

    if (!assignment) {
      return res.status(404).json({
        message: "Your assignment has not been generated."
      });
    }

    if (!assignment.isDrawingStarted) {
      return res.status(403).json({
        message: "Secret Santa drawing has not started yet."
      });
    }

    // Return the result only if this participant has already revealed it
    if (!assignment.isRevealed) {
      return res.status(200).json({
        revealed: false,
        message: "Click Draw My Name to reveal your recipient."
      });
    }

    return res.status(200).json({
      revealed: true,
      recipient: assignment.receiver.name,
      message: "Your Secret Santa recipient is ready!"
    });

  } catch (error) {
    console.error("Get My Assignment Error:", error);

    return res.status(500).json({
      message: error.message
    });
  }
};


// PARTICIPANT REVEALS ASSIGNMENT
const revealMyAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findOne({
      giver: req.user.id
    }).populate("receiver", "name");

    if (!assignment) {
      return res.status(404).json({
        message: "Your assignment has not been generated."
      });
    }

    if (!assignment.isDrawingStarted) {
      return res.status(403).json({
        message: "Drawing has not started yet."
      });
    }

    if (!assignment.isRevealed) {
      assignment.isRevealed = true;
      await assignment.save();
    }

    return res.status(200).json({
      revealed: true,
      recipient: assignment.receiver.name,
      message: "Your Secret Santa recipient is ready!"
    });

  } catch (error) {
    console.error("Reveal Assignment Error:", error);

    return res.status(500).json({
      message: error.message
    });
  }
};
module.exports = {
  createAssignments,
  startDrawing,
  getMyAssignment,
  revealMyAssignment
};