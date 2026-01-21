const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reportType: {
    type: String,
    enum: ['blood-test', 'urine-test', 'x-ray', 'mri', 'ct-scan', 'other'],
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  aiAnalysis: {
    summary: String,
    parameters: [{
      name: String,
      value: String,
      unit: String,
      status: { type: String, enum: ['low', 'normal', 'high', 'critical'] },
      normalRange: String
    }],
    recommendations: [String],
    dietSuggestions: [String],
    supplementSuggestions: [String],
    healthScore: Number
  },
  uploadDate: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Report', reportSchema);
