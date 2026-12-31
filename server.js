
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Frontend
const PUBLIC_DIR = path.join(__dirname, '../public');
app.use(express.static(PUBLIC_DIR));

// MongoDB Schema
const visitSchema = new mongoose.Schema({
    page: {
        type: String,
        required: true,
        unique: true
    },
    count: {
        type: Number,
        default: 0
    }
});

const Visit = mongoose.model('Visit', visitSchema);

// Home page
app.get('/', (req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

// Add visit
app.get('/api/visit', async (req, res) => {
    try {
        const doc = await Visit.findOneAndUpdate(
            { page: 'home' },
            { $inc: { count: 1 } },
            { upsert: true, new: true }
        );

        res.json({ total: doc.count });

    } catch (err) {
        console.error('Visit API error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Get visit count
app.get('/api/count', async (req, res) => {
    try {
        const doc = await Visit.findOne({ page: 'home' });

        res.json({
            total: doc ? doc.count : 0
        });

    } catch (err) {
        console.error('Count API error:', err);
        res.status(500).json({ error: 'Server error' });
    }
});

// Start server only after DB connects
async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error('MONGODB_URI is missing');
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'pegboard'
        });

        console.log('✅ MongoDB Atlas connected');

        app.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });

    } catch (err) {
        console.error('❌ Startup failed:', err);
        process.exit(1);
    }
}

startServer();
