const User = require('../models/User.model');

exports.updateProfile = async (req, res) => {
  try {
    const updates = req.body;
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getHealthScore = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('healthScore');
    res.json({ success: true, healthScore: user.healthScore });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
