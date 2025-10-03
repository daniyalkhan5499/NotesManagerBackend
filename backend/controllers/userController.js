const User = require("../models/userModel");

// @desc   Get all users (admin only)
// @route  GET /api/users
// @access Admin
const getAllUsers = async (req, res) => {
  try {
    // fetch all users but exclude password
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching users:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { getAllUsers };
