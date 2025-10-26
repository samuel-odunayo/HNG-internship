const express = require('express');
const stringRoutes = require('./routes/stringRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use('/', stringRoutes);

// Error handling
app.use(errorHandler);

module.exports = app;
