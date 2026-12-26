
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
      default: undefined
    },

    password: {
      type: String,
      default: undefined
    },

    role: {
      type: String,
      enum: ["admin", "participant"],
      default: "participant"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
