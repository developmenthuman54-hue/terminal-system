const API = "http://localhost:3000";

// Save trip
function saveTrip() {
  const passenger = document.getElementById("passenger").value;
  const passport = document.getElementById("passport").value;
  const driver = document.getElementById("driver").value;
  const destination = document.getElementById("destination").value;
  const fare = document.getElementById("fare").value;

  fetch(`${API}/addTrip`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      passenger,
      passport,
      driver,
      destination,
      type: "Local",
      fare,
      date: new Date().toISOString()
    })
  })
  .then(res => res.json())
  .then(data => {
    alert("Trip saved!");
    loadTrips(); // refresh table after saving
  })
  .catch(err => alert(err));
}

// Load all trips
function loadTrips() {
  fetch(`${API}/trips`)
    .then(res => res.json())
    .then(data => {
      const tbody = document.querySelector("#tripsTable tbody");
      tbody.innerHTML = ""; // clear table
      data.forEach(trip => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${trip.id}</td>
          <td>${trip.passenger}</td>
          <td>${trip.passport}</td>
          <td>${trip.driver}</td>
          <td>${trip.destination}</td>
          <td>${trip.type}</td>
          <td>${trip.fare}</td>
          <td>${trip.date}</td>
        `;
        tbody.appendChild(tr);
      });
    })
    .catch(err => alert(err));
}

// Auto-load trips on page load
window.onload = loadTrips;