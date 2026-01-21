const WearableData = require('../models/WearableData.model');
const User = require('../models/User.model');

exports.connectDevice = async (req, res) => {
  try {
    const { provider, accessToken, refreshToken } = req.body;

    await User.findByIdAndUpdate(req.user.id, {
      $push: {
        wearableConnections: {
          provider,
          connected: true,
          accessToken,
          refreshToken
        }
      }
    });

    res.json({ success: true, message: 'Device connected successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.syncWearableData = async (req, res) => {
  try {
    const { date, steps, caloriesBurned, distance, activeMinutes, heartRate, sleep, source } = req.body;

    const wearableData = await WearableData.findOneAndUpdate(
      { userId: req.user.id, date: new Date(date) },
      {
        userId: req.user.id,
        date: new Date(date),
        steps,
        caloriesBurned,
        distance,
        activeMinutes,
        heartRate,
        sleep,
        source
      },
      { upsert: true, new: true }
    );

    res.json({ success: true, data: wearableData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getWearableData = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const query = { userId: req.user.id };

    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    const data = await WearableData.find(query).sort({ date: -1 });
    res.json({ success: true, data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
