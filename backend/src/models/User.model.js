const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['patient', 'doctor', 'admin'],
    default: 'patient'
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  profile: {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    height: Number, // in cm
    weight: Number, // in kg
    dietType: { type: String, enum: ['vegetarian', 'non-vegetarian', 'vegan', 'other'] },
    smokingStatus: { type: String, enum: ['smoker', 'non-smoker', 'ex-smoker'] },
    activityLevel: { type: String, enum: ['sedentary', 'light', 'moderate', 'active', 'very-active'] },
    healthHistory: [String],
    allergies: [String],
    medications: [String]
  },
  fitnessGoal: {
    type: { type: String, enum: ['weight-loss', 'weight-gain', 'muscle-gain', 'maintenance', 'general-health'] },
    targetWeight: Number,
    targetDate: Date,
    dailyCalorieGoal: Number
  },
  healthScore: {
    overall: { type: Number, default: 0 },
    lastUpdated: Date
  },
  wearableConnections: [{
    provider: { type: String, enum: ['fitbit', 'google-fit', 'apple-health'] },
    connected: { type: Boolean, default: false },
    accessToken: String,
    refreshToken: String
  }],
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
