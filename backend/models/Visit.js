const mongoose = require('mongoose');

const VisitSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, index: true },
  userId: String,
  referral: String,
  timestamp: { type: Date, default: Date.now },
  pages: [String],
  dwellTimes: [Number],
  device: String,
  mood: String,
  feedback: {
    clicked: { type: Boolean, default: false },
    purchased: { type: Boolean, default: false }
  }
});

module.exports = mongoose.model('Visit', VisitSchema);
