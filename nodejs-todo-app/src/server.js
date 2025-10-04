const express = require('express');
const app = express();

app.use(express.json());

// Metrics endpoint
const metricsRouter = require('./metrics');
app.use(metricsRouter);

// Main API routes
require('./routes')(app);

module.exports = app;