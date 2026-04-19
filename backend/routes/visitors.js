const express = require('express');
const router = express.Router();
const Visitor = require('../models/Visitor');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/visitors/track
// @desc    Track visitor
// @access  Public
router.post('/track', async (req, res) => {
  try {
    const visitorData = {
      ip: req.ip || req.connection.remoteAddress,
      userAgent: req.headers['user-agent'],
      page: req.body.page || '/',
      referrer: req.body.referrer || req.headers.referer,
      device: req.body.device,
      browser: req.body.browser
    };

    await Visitor.create(visitorData);
    res.json({
      success: true,
      message: 'Visitor tracked'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/visitors/stats
// @desc    Get visitor statistics
// @access  Private (Admin)
router.get('/stats', protect, authorize('admin', 'editor'), async (req, res) => {
  try {
    const { period = '7d' } = req.query;
    
    let dateFilter = new Date();
    if (period === '24h') {
      dateFilter.setHours(dateFilter.getHours() - 24);
    } else if (period === '7d') {
      dateFilter.setDate(dateFilter.getDate() - 7);
    } else if (period === '30d') {
      dateFilter.setDate(dateFilter.getDate() - 30);
    }

    const totalVisitors = await Visitor.countDocuments({
      timestamp: { $gte: dateFilter }
    });

    const uniqueVisitors = await Visitor.distinct('ip', {
      timestamp: { $gte: dateFilter }
    });

    const topPages = await Visitor.aggregate([
      { $match: { timestamp: { $gte: dateFilter } } },
      { $group: { _id: '$page', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    res.json({
      success: true,
      data: {
        totalVisitors,
        uniqueVisitors: uniqueVisitors.length,
        topPages
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/visitors
// @desc    Get all visitors
// @access  Private (Admin)
router.get('/', protect, authorize('admin', 'editor'), async (req, res) => {
  try {
    const { limit = 100 } = req.query;
    const visitors = await Visitor.find()
      .sort({ timestamp: -1 })
      .limit(parseInt(limit));

    res.json({
      success: true,
      count: visitors.length,
      data: visitors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
