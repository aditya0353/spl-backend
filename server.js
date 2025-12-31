const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connect to MongoDB Atlas
mongoose.connect(
  "mongodb+srv://jaiswaladitya0793_db_user:7HWUDyBFMGmSDOdP@splbackend.d3hh0q5.mongodb.net/spl?retryWrites=true&w=majority&appName=splbackend"
)
.then(() => {
  console.log("✅ Connected to MongoDB Atlas");
})
.catch((err) => {
  console.error("❌ MongoDB connection error:", err);
});

// Define schema
const RegistrationSchema = new mongoose.Schema({
  name: String,
  email: String,
  team: String,
});

const Registration = mongoose.model("Registration", RegistrationSchema);

// API endpoint to save data
app.post("/register", async (req, res) => {
  try {
    const newEntry = new Registration(req.body);
    await newEntry.save();
    res.status(201).send("Registration saved!");
  } catch (err) {
    res.status(500).send(err);
  }
});

// API endpoint to view all data
app.get("/registrations", async (req, res) => {
  try {
    const data = await Registration.find();
    res.json(data);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Test route
app.get("/test", (req, res) => {
  res.send("Backend is working and connected to MongoDB Atlas!");
});

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));