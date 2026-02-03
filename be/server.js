const express = require('express');
const cors = require('cors');
const path = require('path');
const { testConnection } = require('./config/database');
const authRoutes = require('./routes/auth');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Test database connection
testConnection();

// API routes
app.get('/api/health', (req, res) => {
    res.json({
        message: 'Backend is running!',
        timestamp: new Date().toISOString(),
        database: 'MySQL Connected'
    });
});

app.get('/api/test', (req, res) => {
    res.json({
        data: 'Hello from backend!',
        status: 'success'
    });
});

// Auth routes
app.use('/api/auth', authRoutes);

// Serve static files from frontend dist
app.use(express.static(path.join(__dirname, '../fe/dist')));

// Catch all handler for SPA
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../fe/dist/index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📱 Frontend: http://localhost:${PORT}`);
    console.log(`🔌 API: http://localhost:${PORT}/api`);
});