const User = require("../models/User");

// GET Veteran Profile by ID
exports.getProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL VETERANS
exports.getAllVeterans = async (req, res) => {
  try {
    const veterans = await User.find({ role: "veteran" }).select("-password");
    res.status(200).json(veterans);
  } catch (error) {
    console.error("Error fetching veterans:", error);
    res.status(500).json({ message: "Failed to fetch veterans" });
  }
};



// UPDATE Veteran Profile
exports.updateProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, profession, hobbies, city } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { name, profession, hobbies, city },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ message: "Profile updated", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
