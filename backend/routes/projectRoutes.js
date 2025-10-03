 const express = require("express");
const { createProject, listUserProjects, addMember } = require("../controllers/projectController");
const { authMiddleware, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

// Create project (admin only)
router.post("/", authMiddleware, authorizeRoles("admin"), createProject);

// List projects for logged-in user
router.get("/", authMiddleware, listUserProjects);

// Add member (admin only)
router.post("/:id/members", authMiddleware, authorizeRoles("admin"), addMember);

module.exports = router;
