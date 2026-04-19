import mongoose from 'mongoose';

const visitorSchema = new mongoose.Schema({
  page: {
    type: String,
    required: true
  },
  referrer: {
    type: String
  },
  device: {
    type: String,
    enum: ['mobile', 'tablet', 'desktop'],
    default: 'desktop'
  },
  browser: {
    type: String
  },
  ipAddress: {
    type: String
  },
  country: {
    type: String
  },
  city: {
    type: String
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for faster queries
visitorSchema.index({ timestamp: -1 });
visitorSchema.index({ page: 1 });

const Visitor = mongoose.model('Visitor', visitorSchema);

export default Visitor;
