const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  assignee: String,
  priority: String,
  deadline: Date,
  status: { type: String, default: "To Do" }
});

module.exports = mongoose.model("Task", taskSchema);
