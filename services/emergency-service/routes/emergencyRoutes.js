const express = require('express');
const router = express.Router();
const Emergency = require('../models/Emergency');

// Create an emergency
router.post('/', async (req, res) => {
  console.log('Received request headers:', req.headers);
  console.log('Received request body:', req.body); // Debug log
  try {
    const emergency = new Emergency(req.body);
    console.log('Emergency object created:', emergency); // Debug log
    emergency.timeline.push({
      by: 'system',
      note: 'Emergency created',
      status: 'created',
    });
    await emergency.save();
    console.log('Emergency saved with ID:', emergency._id); // Debug log
    res.status(201).json({ id: emergency._id, message: 'Emergency created' });
  } catch (error) {
    console.error('Error saving emergency:', error); // Debug error
    res.status(400).json({ error: error.message });
  }
});

// Get emergency by ID
router.get('/:id', async (req, res) => {
  try {
    const emergency = await Emergency.findById(req.params.id);
    if (!emergency) return res.status(404).json({ error: 'Emergency not found' });
    res.json(emergency);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// List active emergencies
router.get('/', async (req, res) => {
  try {
    const emergencies = await Emergency.find({ status: { $ne: 'closed' } });
    res.json(emergencies);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Update emergency status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status, note, by } = req.body;
    const emergency = await Emergency.findById(req.params.id);
    if (!emergency) return res.status(404).json({ error: 'Emergency not found' });
    emergency.status = status;
    emergency.timeline.push({ by, note, status, at: new Date() });
    emergency.updatedAt = new Date();
    await emergency.save();
    res.json({ message: 'Status updated', emergency });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;