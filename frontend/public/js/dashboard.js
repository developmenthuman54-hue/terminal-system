// dashboard.js — shows trips in table

async function loadTrips() {
    const trips = await getTrips();
    const tbody = document.getElementById("tripsBody");
    if (!tbody) return;

    tbody.innerHTML = "";

    trips.forEach(trip => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${trip.id}</td>
            <td>${trip.passenger}</td>
            <td>${trip.passport}</td>
            <td>${trip.driver}</td>
            <td>${trip.destination}</td>
            <td>${trip.type}</td>
            <td>${trip.fare}</td>
            <td>${new Date(trip.date).toLocaleString()}</td>
        `;
        tbody.appendChild(tr);
    });
}

// Auto load when page opens
window.addEventListener("DOMContentLoaded", loadTrips);