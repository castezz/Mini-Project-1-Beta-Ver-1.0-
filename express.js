// app.js or index.js - Main Express server file

const express = require("express");
const app = express();
const port = 3000;

// Import vehicles JSON data
const vehicles = require("./data/vehicles.json");

// Middleware to serve static files (CSS, JS, images, etc.)
app.use(express.static("public"));

// API route to get vehicles JSON data
app.get("/api/vehicles", async (req, res) => {
  try {
    // Async logic can be added here later if needed
    res.json(vehicles);
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Other routes for static pages or APIs can be added here

// Start server on specified port
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
