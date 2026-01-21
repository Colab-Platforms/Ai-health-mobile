const mongoose = require('mongoose');

const wearableDataSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  steps: Number,
  caloriesBurned: Number,
  distance: Number, // in km
  activeMinutes: Number,
  heartRate: {
    resting: Number,
    average: Number,
    max: Number
  },
  sleep: {
    duration: Number, // in minutes
    deepSleep: Number,
    lightSleep: Number,
    remSleep: Number,
    quality: { type: String, enum: ['poor', 'fair', 'good', 'excellent'] }
  },
  waterIntake: Number, // in ml
  source: {
    type: String,
    enum: ['fitbit', 'google-fit', 'apple-health', 'manual']
  }
}, {
  timestamps: true
});

wearableDataSchema.index({ userId: 1, date: -1 });

module.exports = mongoose.model('WearableData', wearableDataSchema);
