const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const programsRouter = require('./routes/programs');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/programs', programsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});


app.listen(PORT, () => {
  console.log(`✅ Utility Aid Finder API running on port ${PORT}`);
});

module.exports = app;
