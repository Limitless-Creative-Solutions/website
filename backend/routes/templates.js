const express = require('express');
const router = express.Router();
const Template = require('../models/Template');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/templates
// @desc    Get all visible templates
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, premium } = req.query;
    let query = { isVisible: true };

    if (category) query.category = category;
    if (premium === 'true') query.isPremium = true;
    if (premium === 'false') query.isPremium = false;

    const templates = await Template.find(query).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: templates.length,
      data: templates
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/templates/all
// @desc    Get all templates (including hidden)
// @access  Private (Admin)
router.get('/all', protect, authorize('admin', 'editor'), async (req, res) => {
  try {
    const templates = await Template.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: templates.length,
      data: templates
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/templates
// @desc    Create template
// @access  Private (Admin)
router.post('/', protect, authorize('admin', 'editor'), async (req, res) => {
  try {
    const template = await Template.create(req.body);
    res.status(201).json({
      success: true,
      message: 'Template created successfully',
      data: template
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/templates/:id
// @desc    Update template
// @access  Private (Admin)
router.put('/:id', protect, authorize('admin', 'editor'), async (req, res) => {
  try {
    const template = await Template.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    res.json({
      success: true,
      message: 'Template updated successfully',
      data: template
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/templates/:id
// @desc    Delete template
// @access  Private (Admin)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const template = await Template.findByIdAndDelete(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    res.json({
      success: true,
      message: 'Template deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/templates/:id/download
// @desc    Increment download count
// @access  Public
router.post('/:id/download', async (req, res) => {
  try {
    const template = await Template.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloads: 1 } },
      { new: true }
    );

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    res.json({
      success: true,
      message: 'Download count updated',
      data: template
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
