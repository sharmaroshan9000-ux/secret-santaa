
const mongoose = require("mongoose");

const assignmentSchema = new mongoose.Schema(
  {
    giver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    isRevealed: {
      type: Boolean,
      default: false
    },

    isDrawingStarted: {
      type: Boolean,
      default: false
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Assignment", assignmentSchema);
