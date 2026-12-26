
const User = require("../models/User");

// ADMIN ADDS PARTICIPANT
const addParticipant = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Please enter participant name"
      });
    }

    const normalizedName = name.trim();

    const existingUser = await User.findOne({
      name: {
        $regex: `^${normalizedName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
        $options: "i"
      }
    });

    if (existingUser) {
      return res.status(400).json({
        message: "This participant name already exists"
      });
    }

    const participant = await User.create({
      name: normalizedName,
      password: null,
      role: "participant"
    });

    res.status(201).json({
      message: "Participant added successfully",
      participant: {
        id: participant._id,
        name: participant.name
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// GET ALL PARTICIPANTS
const getParticipants = async (req, res) => {
  try {
    const participants = await User.find({
      role: "participant"
    }).select("name email");

    res.status(200).json({
      participants
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};


// EXPORT FUNCTIONS
module.exports = {
  addParticipant,
  getParticipants
};
