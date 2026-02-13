const express = require('express');
const router = express.Router();

const User = require('../models/User');

// Insert one or many users
router.post('/', async (req, res) => {
  try {
    const payload = req.body;

    if (!payload || (Array.isArray(payload) && payload.length === 0)) {
      return res.status(400).json({ error: 'Request body cannot be empty' });
    }

    let result;
    if (Array.isArray(payload)) {
      result = await User.insertMany(payload, { ordered: true });
    } else {
      result = await User.create(payload);
    }

    return res.status(201).json(result);
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation error',
        details: err.errors,
      });
    }

    if (err.code === 11000) {
      return res.status(409).json({
        error: 'Duplicate key error',
        keyValue: err.keyValue,
      });
    }

    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Fetch all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

