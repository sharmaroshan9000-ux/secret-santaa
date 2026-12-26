
const express = require("express");
const router = express.Router();

const {
  protect,
  adminOnly
} = require("../middleware/authMiddleware");

const {
  createAssignments,
  startDrawing,
  getMyAssignment,
  revealMyAssignment
} = require("../controllers/assignmentController");

// Admin routes
router.post("/generate", protect, adminOnly, createAssignments);
router.post("/start", protect, adminOnly, startDrawing);

// Participant routes
router.get("/my", protect, getMyAssignment);
router.post("/reveal", protect, revealMyAssignment);

module.exports = router;
