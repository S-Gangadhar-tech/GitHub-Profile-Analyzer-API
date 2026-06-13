const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { errorHandler } = require('./middlewares/errorHandlerMiddleware');

// Routes
const profileRoutes = require('./routes/githubProfileRoutes');

const app = express();

// Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/githubProfiles', profileRoutes);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
