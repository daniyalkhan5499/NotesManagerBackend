 const express = require("express");
const { getAllUsers } = require("../controllers/userController");
const { authMiddleware, authorizeRoles } = require("../middleware/auth");

const router = express.Router();

// only admin can list users
router.get("/", authMiddleware, authorizeRoles("admin"), getAllUsers);

module.exports = router;
