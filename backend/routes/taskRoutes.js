 const express = require("express");
const { createTask, listTasks, updateTask, deleteTask } = require("../controllers/taskController");
const { authMiddleware, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

// Create task under project (admin only)
router.post("/:projectId/tasks", authMiddleware, authorizeRoles("admin"), createTask);

// List all tasks in a project
router.get("/:projectId/tasks", authMiddleware, listTasks);

// Update task (admin full, member status only)
router.put("/:id", authMiddleware, updateTask);

// Delete task (admin only)
router.delete("/:id", authMiddleware, authorizeRoles("admin"), deleteTask);

module.exports = router;
