

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Create Express App
const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(() => console.log("BIT MongoDB Connected"))
.catch(err => console.log("Connection Error:", err));

// Schema & Model
const Person = mongoose.model("Person", new mongoose.Schema({
  name: String,
  age: Number,
  email: String,
  department: String,
  phone: Number,
  address: String,
  dob: Date
}), "students");

// Routes
app.get("/", async (_req, res) => {
  try {
    const people = await Person.find().sort({ name: 1 });
    res.json(people);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post("/", async (req, res) => {
  try {
    const dob = new Date(req.body.dob);
    if (isNaN(dob.getTime())) return res.status(400).json({ error: "Invalid date format" });

    const person = await Person.create({
      name: req.body.name,
      age: Number(req.body.age),
      email: req.body.email,
      department: req.body.department,
      phone: Number(req.body.phone),
      address: req.body.address,
      dob
    });

    res.status(200).json(person);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.put("/:id", async (req, res) => {
  try {
    const dob = new Date(req.body.dob);
    if (isNaN(dob.getTime())) return res.status(400).json({ error: "Invalid date format" });

    const updated = await Person.findByIdAndUpdate(
      req.params.id,
      {
        name: req.body.name,
        age: Number(req.body.age),
        email: req.body.email,
        department: req.body.department,
        phone: Number(req.body.phone),
        address: req.body.address,
        dob
      },
      { new: true }
    );

    if (!updated) return res.status(400).json({ error: "Not Found" });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

app.delete("/:id", async (req, res) => {
  try {
    const deleted = await Person.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not Found" });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Start server
app.listen(4001, () => console.log("Server is running at http://localhost:4001"));