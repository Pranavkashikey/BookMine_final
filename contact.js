const express = require('express');
const router = express.Router();
const Message = require('../models/Message'); // Import the Mongoose model

// Endpoint to handle message submissions
router.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate request body
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  try {
    // Save the message to the database
    const newMessage = new Message({ name, email, subject, message });
    await newMessage.save(); // Save to MongoDB

    res.status(201).json({ message: 'Message stored successfully!' });
  } catch (error) {
    console.error('Error saving message:', error);
    res.status(500).json({ message: 'Failed to store message.', error: error.message });
  }
});

module.exports = router;
