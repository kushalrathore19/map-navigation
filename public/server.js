const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory database
let savedMarkers = [
    { id: 1, lat: 28.9931, lng: 77.0151, title: 'Starting Point (Sonipat)' }
];

app.get('/api/markers', (req, res) => {
    res.json(savedMarkers);
});

app.post('/api/markers', (req, res) => {
    const { lat, lng, title } = req.body;
    if (!lat || !lng) return res.status(400).json({ error: "Lat and Lng required" });
    
    const newMarker = { id: Date.now(), lat, lng, title: title || 'Pinned Location' };
    savedMarkers.push(newMarker);
    res.status(201).json(newMarker);
});

app.listen(PORT, () => {
    console.log(`🚀 Map Server running at http://localhost:${PORT}`);
});