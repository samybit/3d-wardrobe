const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Outfit = require('./models/Outfit');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes
app.get('/api/outfits', async (req, res) => {
    try {
        const outfits = await Outfit.find();
        res.json(outfits);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/outfits', async (req, res) => {
    try {
        const newOutfit = new Outfit(req.body);
        const savedOutfit = await newOutfit.save();
        res.status(201).json(savedOutfit);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});