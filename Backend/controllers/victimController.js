// controllers/victimController.js
const User = require('../models/User.js');  // ✅ Correct model

exports.getVictimRequest = async (req, res) => {
  const { email } = req.params;

  try {
    const victimData = await User.findOne({ email });

    if (!victimData) {
      return res.status(404).json({ message: 'No user found with this email' });
    }

    // Optional: if you only want victims
    if (victimData.role !== 'victim') {
      return res.status(403).json({ message: 'User is not a victim' });
    }

    res.json(victimData);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};
