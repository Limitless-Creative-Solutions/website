const express = require('express');
const router = express.Router();
const Settings = require('../models/Settings');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/settings
// @desc    Get all settings
// @access  Public (for theme settings)
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let query = {};
    
    if (category) query.category = category;

    const settings = await Settings.find(query);
    
    // Convert to key-value object
    const settingsObj = {};
    settings.forEach(setting => {
      settingsObj[setting.key] = setting.value;
    });

    res.json({
      success: true,
      data: settingsObj
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   GET /api/settings/:key
// @desc    Get single setting
// @access  Public
router.get('/:key', async (req, res) => {
  try {
    const setting = await Settings.findOne({ key: req.params.key });
    
    if (!setting) {
      return res.status(404).json({
        success: false,
        message: 'Setting not found'
      });
    }

    res.json({
      success: true,
      data: setting.value
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   PUT /api/settings/:key
// @desc    Update or create setting
// @access  Private (Admin)
router.put('/:key', protect, authorize('admin'), async (req, res) => {
  try {
    const { value, category } = req.body;

    let setting = await Settings.findOne({ key: req.params.key });

    if (setting) {
      setting.value = value;
      if (category) setting.category = category;
      await setting.save();
    } else {
      setting = await Settings.create({
        key: req.params.key,
        value,
        category: category || 'general'
      });
    }

    res.json({
      success: true,
      message: 'Setting updated successfully',
      data: setting
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   POST /api/settings/bulk
// @desc    Update multiple settings
// @access  Private (Admin)
router.post('/bulk', protect, authorize('admin'), async (req, res) => {
  try {
    const { settings } = req.body;

    const promises = Object.keys(settings).map(async (key) => {
      let setting = await Settings.findOne({ key });
      
      if (setting) {
        setting.value = settings[key];
        return setting.save();
      } else {
        return Settings.create({
          key,
          value: settings[key],
          category: 'general'
        });
      }
    });

    await Promise.all(promises);

    res.json({
      success: true,
      message: 'Settings updated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// @route   DELETE /api/settings/:key
// @desc    Delete setting
// @access  Private (Admin)
router.delete('/:key', protect, authorize('admin'), async (req, res) => {
  try {
    const setting = await Settings.findOneAndDelete({ key: req.params.key });

    if (!setting) {
      return res.status(404).json({
        success: false,
        message: 'Setting not found'
      });
    }

    res.json({
      success: true,
      message: 'Setting deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
