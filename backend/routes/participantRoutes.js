
const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");
const {
  addParticipant,
  getParticipants
} = require("../controllers/participantController");

// Admin can add participants
router.post("/", protect, adminOnly, addParticipant);

// Admin can view all participants
router.get("/", protect, adminOnly, getParticipants);


module.exports = router;
