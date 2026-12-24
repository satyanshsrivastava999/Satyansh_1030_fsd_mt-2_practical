const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

const studentSchema = new mongoose.Schema({
  name:   { type: String, required: true, trim: true },
  age:    { type: Number, required: true, min: 1 },
  course: { type: String, required: true, trim: true },
  branch: { type: String, required: true, trim: true }
});

const Student = mongoose.model("Student", studentSchema, "students");

// CREATE
app.post("/students", async (req, res) => {
  try {
    const student = await Student.create(req.body || {});
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
app.put("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body || {} },
      { returnDocument: "after", runValidators: true }
    );
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.status(200).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE
app.delete("/students/:id", async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found" });
    res.status(200).json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(3000, () => console.log("Server running on port 3000"));
  })
  .catch(err => console.log("Connection failed:", err.message));