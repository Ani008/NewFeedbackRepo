const express = require('express');
const router = express.Router();

const Feedback = require('../models/Feedback');

console.log('Feedback model type:', typeof Feedback);
console.log('Feedback model keys:', Object.keys(Feedback));

// Submit feedback
router.post('/', async (req, res) => {
  try {
    const feedback = await Feedback.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: feedback
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get all feedbacks
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.findAll({
      order: [['createdAt', 'DESC']]
    });

    res.json(feedbacks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
});
// DELETE feedback
router.delete('/:id', async (req, res) => {
  try {
    const feedback = await Feedback.findByPk(req.params.id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback not found'
      });
    }

    await feedback.destroy();

    res.json({
      success: true,
      message: 'Feedback deleted successfully'
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});
module.exports = router;