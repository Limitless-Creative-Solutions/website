const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  ip: String,
  userAgent: String,
  page: String,
  referrer: String,
  country: String,
  city: String,
  device: String,
  browser: String,
  timestamp: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
visitorSchema.index({ timestamp: -1 });
visitorSchema.index({ ip: 1 });

module.exports = mongoose.model('Visitor', visitorSchema);
