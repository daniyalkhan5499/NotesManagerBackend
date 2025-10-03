 const Task = require("../models/taskModel");
const Project = require("../models/projectModel");

// Create task (admin only)
const createTask = async (req, res) => {
  try {
    const { title, dueDate, assignedTo } = req.body;
    const { projectId } = req.params;

    // ensure project exists
    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const task = await Task.create({
      title,
      dueDate,
      projectId,
      assignedTo
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Error creating task", error: err.message });
  }
};

// List all tasks in a project
const listTasks = async (req, res) => {
  try {
    const { projectId } = req.params;
    const tasks = await Task.find({ projectId }).populate("assignedTo", "name email role");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tasks", error: err.message });
  }
};

// Update task
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const task = await Task.findById(id);
    if (!task) return res.status(404).json({ message: "Task not found" });

    if (req.user.role === "admin") {
      // admin can update all fields
      Object.assign(task, updates);
    } else if (req.user.role === "member") {
      // member can only update status
      if (updates.status) {
        task.status = updates.status;
      } else {
        return res.status(403).json({ message: "Members can only update status" });
      }
    }

    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Error updating task", error: err.message });
  }
};

// Delete task (admin only)
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await Task.findByIdAndDelete(id);

    if (!task) return res.status(404).json({ message: "Task not found" });

    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task", error: err.message });
  }
};

module.exports = { createTask, listTasks, updateTask, deleteTask };
