const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const foodRoutes = require('./routes/foodRoutes');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'Bite Bridge API',
    timestamp: new Date().toISOString(),
  });
});

// Phase 1: Authentication routes
app.use('/api/auth', authRoutes);

// Phase 2: Surplus food listings (Donor)
app.use('/api/food', foodRoutes);

// ============================================================================
// Teammate Route Placeholders (Phases 3 - 4)
// Uncomment and mount each feature router as teammates implement them:
// ============================================================================
// app.use('/api/claims', require('./routes/claimRoutes'));  // Phase 3: Food claims & volunteer pickups
// app.use('/api/stats', require('./routes/statsRoutes'));   // Phase 4: Platform impact & admin analytics

// 404 fallback
app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('[Server] Unhandled error:', err.stack || err.message);
  res.status(err.statusCode || 500).json({
    message: err.message || 'Internal server error',
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`[Server] Bite Bridge API listening on http://localhost:${PORT}`);
});
