import express from 'express';
import Visitor from '../models/Visitor.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';
import Message from '../models/Message.js';
import BlogPost from '../models/BlogPost.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/stats
// @desc    Get dashboard statistics
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    // Get counts
    const totalProjects = await Project.countDocuments({ isActive: true });
    const totalServices = await Service.countDocuments({ isActive: true });
    const totalMessages = await Message.countDocuments();
    const unreadMessages = await Message.countDocuments({ isRead: false });
    const totalBlogPosts = await BlogPost.countDocuments({ isPublished: true });
    
    // Get visitor stats
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const todayVisitors = await Visitor.countDocuments({
      timestamp: { $gte: today }
    });

    const last7Days = new Date();
    last7Days.setDate(last7Days.getDate() - 7);
    
    const weekVisitors = await Visitor.countDocuments({
      timestamp: { $gte: last7Days }
    });

    const totalVisitors = await Visitor.countDocuments();

    // Get recent messages
    const recentMessages = await Message.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email subject status createdAt');

    // Get visitor trends (last 7 days)
    const visitorTrends = await Visitor.aggregate([
      {
        $match: {
          timestamp: { $gte: last7Days }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$timestamp' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 }
      }
    ]);

    // Get popular pages
    const popularPages = await Visitor.aggregate([
      {
        $group: {
          _id: '$page',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 5
      }
    ]);

    res.status(200).json({
      success: true,
      data: {
        counts: {
          projects: totalProjects,
          services: totalServices,
          messages: totalMessages,
          unreadMessages,
          blogPosts: totalBlogPosts
        },
        visitors: {
          today: todayVisitors,
          week: weekVisitors,
          total: totalVisitors
        },
        recentMessages,
        visitorTrends,
        popularPages
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

// @route   POST /api/stats/track
// @desc    Track visitor
// @access  Public
router.post('/track', async (req, res) => {
  try {
    const { page, referrer, device, browser } = req.body;

    await Visitor.create({
      page: page || '/',
      referrer,
      device: device || 'desktop',
      browser,
      ipAddress: req.ip
    });

    res.status(201).json({
      success: true,
      message: 'Visitor tracked'
    });
  } catch (error) {
    console.error('Track visitor error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error'
    });
  }
});

export default router;
