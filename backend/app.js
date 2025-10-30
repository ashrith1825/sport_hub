// Load environment and DB first
require('dotenv').config();
require('./app_api/models/db');

const express = require('express');
const path = require('path');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const bodyParser = require('body-parser');

const apiRoutes = require('./app_api/routes');

const app = express();

// Middleware
app.use(helmet());
app.use(cors()); // open CORS for demo; lock down in production
app.use(morgan('dev'));
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api', apiRoutes);

// Health endpoint
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// 404 handler for API
app.use((req, res) => {
  res.status(404).json({ message: 'Not Found' });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error('Server error:', err);
  res.status(err.status || 500).json({ message: err.message || 'Internal Server Error' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`✅ SportSphere API running at http://localhost:${port}`);
});
    