const express = require('express');
const Post = require('../models/Post');
const auth = require('../middleware/auth');

const router = express.Router();

// Get feed (posts from followed users)
router.get('/', auth, async (req, res) => {
  try {
    const currentUser = req.user;
    
    // Get posts from users that the current user follows
    const posts = await Post.find({
      user: { $in: currentUser.following }
    })
      .populate('user', 'username')
      .populate('likes', 'username')
      .populate('comments.user', 'username')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

