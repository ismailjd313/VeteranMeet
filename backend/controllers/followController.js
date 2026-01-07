const User = require("../models/User");

// FOLLOW A VETERAN
exports.followVeteran = async (req, res) => {
  try {
    const { followerId, followingId } = req.body;

    const follower = await User.findById(followerId);
    const following = await User.findById(followingId);

    if (!follower || !following) return res.status(404).json({ message: "User not found" });

    if (!follower.following) follower.following = [];
    if (!following.followers) following.followers = [];

    if (follower.following.includes(followingId))
      return res.status(400).json({ message: "Already following" });

    follower.following.push(followingId);
    following.followers.push(followerId);

    await follower.save();
    await following.save();

    res.status(200).json({ message: "Followed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
