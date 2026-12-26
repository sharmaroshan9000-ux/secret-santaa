
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Import routes
const authRoutes = require("./routes/authRoutes");
const participantRoutes = require("./routes/participantRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/participants", participantRoutes);
app.use("/api/assignments", assignmentRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Secret Santa Backend is running!");
});

// Server port
const PORT = process.env.PORT || 5000;

// Connect database and start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
