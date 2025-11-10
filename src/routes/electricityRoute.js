const express = require('express');
const { calculateElectricityCharge } = require('../services/electricityCalculator');

const router = express.Router();

const isInvalidReading = (value) =>
  typeof value !== 'number' || Number.isNaN(value) || value < 0;

router.post('/', (req, res) => {
  const { startRead, endRead } = req.body ?? {};

  if (isInvalidReading(startRead) || isInvalidReading(endRead) || endRead <= startRead) {
    return res.status(400).json({
      message: 'startRead and endRead must be numeric, non-negative, and endRead must be greater than startRead.'
    });
  }

  try {
    const result = calculateElectricityCharge(startRead, endRead);
    return res.json(result);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

module.exports = router;

