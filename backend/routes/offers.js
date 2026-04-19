const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/offers
// @desc    Get all active offers
// @access  Public
router.get('/', async (req, res) => {
  try {
    const offers = await Offer.find({ 
      isActive: true,
      $or: [
        { validUntil: { $exists: false } },
        { validUntil: { $gte: new Date() } }
      ]
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: offers.length,
      data: offers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/offers/all
// @desc    Get all offers (including inactive)
// @access  Private (Admin)
router.get('/all', protect, authorize('admin', 'editor'), async (req, res) => {
  try {
    const offers = await Offer.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: offers.length,
      data: offers
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/offers
// @desc    Create offer
// @access  Private (Admin)
router.post('/', protect, authorize('admin', 'editor'), async (req, res) => {
  try {
    const offer = await Offer.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Offer created successfully',
      data: offer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/offers/:id
// @desc    Update offer
// @access  Private (Admin)
router.put('/:id', protect, authorize('admin', 'editor'), async (req, res) => {
  try {
    const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found'
      });
    }

    res.json({
      success: true,
      message: 'Offer updated successfully',
      data: offer
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/offers/:id
// @desc    Delete offer
// @access  Private (Admin)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const offer = await Offer.findByIdAndDelete(req.params.id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found'
      });
    }

    res.json({
      success: true,
      message: 'Offer deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
