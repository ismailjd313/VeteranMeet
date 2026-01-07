const express = require("express");
const router = express.Router();
const { createPost, getPosts } = require("../controllers/postController");

// Create Post
router.post("/", createPost);

// Get All Posts
router.get("/", getPosts);

module.exports = router;
