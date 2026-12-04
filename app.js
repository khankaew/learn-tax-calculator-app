const express = require('express');
const path = require('path');
const { calculateTax } = require('./taxCalculator');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/tax', (req, res) => {
  try {
    const income = req.query.income;
    const tax = calculateTax(income);
    res.json({ income: Number(income), tax });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

module.exports = app;
