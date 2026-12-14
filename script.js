// NETRA sample fleet data (Part 5)
const rovers = [
    { id: "R-01", zone: "Library",       status: "Online", battery: 92, temperature: 32, sonar: 120, speed: 1.2, distance: 2.4 },
    { id: "R-02", zone: "Admin Block",   status: "Online", battery: 78, temperature: 35, sonar: 95,  speed: 0.9, distance: 1.8 },
    { id: "R-03", zone: "R&D Block",     status: "Online", battery: 65, temperature: 38, sonar: 140, speed: 1.5, distance: 3.1 },
    { id: "R-04", zone: "Hostel Gate",   status: "Online", battery: 84, temperature: 33, sonar: 110, speed: 1.1, distance: 2.0 },
    { id: "R-05", zone: "Food Court",    status: "Online", battery: 48, temperature: 41, sonar: 75,  speed: 0.7, distance: 1.5 },
    { id: "R-06", zone: "Sports Arena",  status: "Online", battery: 89, temperature: 31, sonar: 160, speed: 1.3, distance: 2.8 }
];

let selectedRover = rovers[0];

// Update the clock every second.
function updateClock() {
    const clock = document.getElementById("clock");
    if (clock) clock.textContent = new Date().toLocaleTimeString();
}

// Build the fleet table and support search and row selection.
function renderFleet() {
    const body = document.getElementById("fleet-body");
    const searchInput = document.getElementById("rover-search");
    if (!body || !searchInput) return;

    const search = searchInput.value.trim().toLowerCase();
    body.innerHTML = "";

    rovers
        .filter(rover =>
            rover.id.toLowerCase().includes(search) ||
            rover.zone.toLowerCase().includes(search)
        )
        .forEach(rover => {
            const row = document.createElement("tr");

            if (rover.id === selectedRover.id) {
                row.classList.add("selected-row");
                row.setAttribute("aria-selected", "true");
            }

            row.innerHTML = `
                <td>${rover.id}</td>
                <td>${rover.zone}</td>
                <td class="status-${rover.status.toLowerCase()}">${rover.status}</td>
                <td>${rover.battery.toFixed(0)}%</td>
                <td>${rover.temperature.toFixed(1)}°C</td>
                <td>${rover.sonar.toFixed(0)} cm</td>
                <td>${rover.speed.toFixed(1)} m/s</td>
            `;

            row.addEventListener("click", () => {
                selectedRover = rover;
                renderFleet();
                updateTelemetry();
            });

            body.appendChild(row);
        });
}

// Update the four KPI cards.
function updateDashboard() {
    const online = rovers.filter(rover => rover.status === "Online").length;
    const averageBattery =
        rovers.reduce((sum, rover) => sum + rover.battery, 0) / rovers.length;
    const totalDistance =
        rovers.reduce((sum, rover) => sum + rover.distance, 0);

    document.getElementById("online-count").textContent = `${online} / ${rovers.length}`;
    document.getElementById("average-battery").textContent = `${averageBattery.toFixed(0)}%`;
    document.getElementById("distance").textContent = `${totalDistance.toFixed(1)} km`;

    // Alert count remains zero in this stage because alert logic is not added yet.
    document.getElementById("alert-count").textContent = "0";

    renderFleet();
}

// Show the selected rover's values in the telemetry cards.
function updateTelemetry() {
    document.getElementById("selected-rover-label").textContent = selectedRover.id;
    document.getElementById("battery-value").textContent = `${selectedRover.battery}%`;
    document.getElementById("temperature-value").textContent = `${selectedRover.temperature}°C`;
    document.getElementById("sonar-value").textContent = `${selectedRover.sonar} cm`;
    document.getElementById("speed-value").textContent = `${selectedRover.speed.toFixed(1)} m/s`;
}

// Start the dashboard after the HTML has loaded.
document.addEventListener("DOMContentLoaded", () => {
    updateClock();
    setInterval(updateClock, 1000);

    document.getElementById("rover-search").addEventListener("input", renderFleet);
    updateDashboard();
    updateTelemetry();

    // The dispatch control is a visual placeholder until mission logic is implemented.
    document.getElementById("dispatch-button").addEventListener("click", () => {
        alert("Mission dispatch functionality is not included in this stage.");
    });
});