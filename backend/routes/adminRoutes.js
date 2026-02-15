const express = require("express");
const router = express.Router();
const { getUsers, getMovies } = require("../controllers/adminController");
const { protect, admin } = require("../middleware/authMiddleware");

// All admin routes must pass 'protect' + 'admin' middleware
router.get("/users", protect, admin, getUsers);
router.get("/movies", protect, admin, getMovies);

module.exports = router;
