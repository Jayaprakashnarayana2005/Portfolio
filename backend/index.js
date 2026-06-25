const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// Database Connection
mongoose.connect('mongodb://localhost:27017/portfolio')
    .then(() => console.log('✅ Connected to MongoDB (portfolio database)'))
    .catch(err => console.error('❌ Could not connect to MongoDB:', err));

// Database Schema
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    date: { type: Date, default: Date.now }
});

const Contact = mongoose.model('Contact', contactSchema);

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Log all incoming requests
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.use(express.static(path.join(__dirname, '../frontend')));

// API Routes
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        
        console.log(`📩 New message from ${name} (${email})`);

        const newContact = new Contact({ name, email, message });
        await newContact.save();
        
        res.status(200).json({ success: true, message: 'Message saved to database successfully!' });
    } catch (error) {
        console.error('❌ Error saving message:', error);
        res.status(500).json({ success: false, message: 'Failed to save message' });
    }
});

// Serve the frontend for any other route (Express 5 compatible catch-all)
app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
        res.sendFile(path.join(__dirname, '../frontend/index.html'));
    } else {
        next();
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
