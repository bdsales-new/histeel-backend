require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// FRONTEND_URL can hold a single URL or a comma-separated list, e.g.:
// https://histeel.in,https://www.histeel.in,https://histeel-frontend-sooty.vercel.app
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:8080',
  ...(process.env.FRONTEND_URL || '').split(',').map((s) => s.trim()),
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS blocked for origin: ${origin}`));
    }
  },
  credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/services', require('./routes/services'));
app.use('/api/certifications', require('./routes/certifications'));
app.use('/api/work-examples', require('./routes/workexamples'));
app.use('/api/industries', require('./routes/industries'));
app.use('/api/home-content', require('./routes/homeContent'));
app.use('/api/settings', require('./routes/settings'));
app.use('/api/enquiries', require('./routes/enquiries'));
app.use('/api/sections', require('./routes/sections'));
app.use('/api/upload', require('./routes/upload'));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 8000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
