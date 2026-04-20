// Initialize map centered on Sonipat
const map = L.map('map').setView([28.9931, 77.0151], 10);

// Load map tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(map);

// Add Search Bar
L.Control.geocoder({
    defaultMarkGeocode: true
}).addTo(map);

// Add Navigation / Routing Machine
L.Routing.control({
    waypoints: [], 
    routeWhileDragging: true,
    geocoder: L.Control.Geocoder.nominatim() 
}).addTo(map);

const statusDiv = document.getElementById('status');

// Load saved pins from backend
async function loadMarkers() {
    try {
        const res = await fetch('/api/markers');
        const markers = await res.json();
        markers.forEach(m => {
            L.marker([m.lat, m.lng]).addTo(map).bindPopup(`<b>${m.title}</b>`);
        });
        statusDiv.innerText = `Loaded ${markers.length} saved pins.`;
    } catch (e) { 
        statusDiv.innerText = "Error loading database.";
        console.error("Could not load markers:", e); 
    }
}

// Save new pin on map click
map.on('click', async function(e) {
    const title = prompt("Enter a name to save this location:");
    if (!title) return;
    
    try {
        statusDiv.innerText = "Saving to database...";
        const res = await fetch('/api/markers', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ lat: e.latlng.lat, lng: e.latlng.lng, title })
        });
        
        if (res.ok) {
            L.marker([e.latlng.lat, e.latlng.lng]).addTo(map).bindPopup(`<b>${title}</b>`);
            statusDiv.innerText = "Location saved successfully!";
        }
    } catch (e) { 
        statusDiv.innerText = "Failed to save.";
        console.error(e); 
    }
});

// Initialize
loadMarkers();