// api.js — central API calls

async function getTrips() {
    try {
        const res = await fetch("http://localhost:3000/trips");
        return await res.json();
    } catch (err) {
        console.error("Error fetching trips:", err);
        return [];
    }
}

async function addTrip(trip) {
    try {
        const res = await fetch("http://localhost:3000/addTrip", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(trip)
        });
        return await res.json();
    } catch (err) {
        console.error("Error adding trip:", err);
        return { error: err.message };
    }
}

// Example usage
// addTrip({ passenger:"John", passport:"A123", driver:"Taxi", destination:"Erbil", type:"Local", fare:"50KM", date:new Date().toISOString() });