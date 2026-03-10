// offline.js — handles offline storage and sync

const offlineTrips = [];

// Save trip offline if backend not reachable
function saveTripOffline(trip) {
    offlineTrips.push(trip);
    localStorage.setItem("offlineTrips", JSON.stringify(offlineTrips));
    alert("Trip saved offline!");
}

// Try sending offline trips when back online
function syncOfflineTrips() {
    const trips = JSON.parse(localStorage.getItem("offlineTrips") || "[]");
    trips.forEach(trip => {
        fetch("http://localhost:3000/addTrip", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(trip)
        })
        .then(res => res.json())
        .then(() => console.log("Offline trip synced"))
        .catch(() => console.log("Sync failed, will retry later"));
    });
    localStorage.removeItem("offlineTrips");
}

// Listen for online event
window.addEventListener("online", syncOfflineTrips);