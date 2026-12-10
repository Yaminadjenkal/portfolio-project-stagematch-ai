require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

const PORT = process.env.PORT || 3000;

// Allow requests from the React frontend
app.use(cors({
  origin: "http://localhost:5173"
}));

// Allow the server to read JSON requests
app.use(express.json());

// Test route
app.get("/api/health", (req, res) => {
  res.status(200).json({
    message: "StageMatch AI backend is running!"
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
