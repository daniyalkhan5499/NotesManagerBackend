 const Project = require("../models/projectModel");

// Create project (admin only)
const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    const project = await Project.create({
      name,
      description,
      members: [req.user.id], // creator automatically a member
      createdBy: req.user.id
    });

    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: "Error creating project", error: err.message });
  }
};

// List projects that a user is part of
const listUserProjects = async (req, res) => {
  try {
    const projects = await Project.find({ members: req.user.id }).populate("members", "name email role");
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects", error: err.message });
  }
};

// Add member to project (admin only)
const addMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) return res.status(404).json({ message: "Project not found" });

    if (!project.members.includes(userId)) {
      project.members.push(userId);
      await project.save();
    }

    res.json({ message: "Member added", project });
  } catch (err) {
    res.status(500).json({ message: "Error adding member", error: err.message });
  }
};

module.exports = { createProject, listUserProjects, addMember };
