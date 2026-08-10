const API_URL = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson";
const container = document.getElementById("data-container");

async function getEarthquakeData() {
    // 1. Show a loading message while fetching data from the server
    container.innerHTML = `<p style="text-align: center; color: #888; width: 100%;">Loading live earthquake data...</p>`;

    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        const earthquakes = data.features;
        
        // Clear the loading message once data arrives
        container.innerHTML = "";
        
        for (let i = 0; i < 20; i++) {
            const quake = earthquakes[i];
            const mag = quake.properties.mag.toFixed(1);
            const place = quake.properties.place;
            const time = new Date(quake.properties.time).toLocaleTimeString();

            const card = document.createElement("div");
            card.className = "card";

            // 2. Color-code the left border based on earthquake magnitude severity
            if (mag >= 5.0) {
                card.style.borderLeftColor = "#ff2e2e"; // High severity (Red)
            } else if (mag >= 3.0) {
                card.style.borderLeftColor = "#ffa500"; // Medium severity (Orange)
            } else {
                card.style.borderLeftColor = "#2ecc71"; // Low severity (Green)
            }

            card.innerHTML = `
                <h2 class="magnitude">Mag: ${mag}</h2>
                <p class="location">Location: ${place}</p>
                <p class="time">Time: ${time}</p>
            `;

            container.appendChild(card);
        }
        
    } catch (error) {
        container.innerHTML = `<p style="color: #ff5252; text-align: center;">Error loading earthquake data. Please check your network connection.</p>`;
        console.error("Connection failed:", error);
    }
}

getEarthquakeData();