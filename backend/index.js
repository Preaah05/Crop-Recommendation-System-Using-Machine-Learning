const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// A placeholder for MongoDB URI until we set it up properly
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/crop_db';

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Failed to connect to MongoDB', err));

// Python ML Service URL
const ML_API_URL = process.env.ML_API_URL || 'http://127.0.0.1:8000/predict';

// Routes
app.get('/', (req, res) => {
    res.send('Crop Recommendation Backend API is running');
});

// Proxy route for ML Predictions
app.post('/api/predict', async (req, res) => {
    try {
        // Forward the exact JSON payload to the Python microservice
        const response = await axios.post(ML_API_URL, req.body);
        res.json(response.data);
    } catch (error) {
        console.error('Error proxying to ML service:', error.message);
        res.status(500).json({ error: 'Failed to get prediction from ML model' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Node Server running on port ${PORT}`);
});
