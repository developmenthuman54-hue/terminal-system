// printer.js — handles printing tickets

function printTicket(trip) {
    const content = `
        <h2>Terminal Ticket</h2>
        <p><strong>Passenger:</strong> ${trip.passenger}</p>
        <p><strong>Passport:</strong> ${trip.passport}</p>
        <p><strong>Driver:</strong> ${trip.driver}</p>
        <p><strong>Destination:</strong> ${trip.destination}</p>
        <p><strong>Type:</strong> ${trip.type}</p>
        <p><strong>Fare:</strong> ${trip.fare}</p>
        <p><strong>Date:</strong> ${new Date(trip.date).toLocaleString()}</p>
    `;
    const printWindow = window.open('', '', 'height=400,width=600');
    printWindow.document.write(content);
    printWindow.document.close();
    printWindow.print();
}

// Optional: print last trip
const printBtn = document.getElementById("printBtn");
if (printBtn) {
    printBtn.addEventListener("click", () => {
        fetch("http://localhost:3000/trips")
            .then(res => res.json())
            .then(trips => {
                if (trips.length > 0) {
                    printTicket(trips[trips.length - 1]);
                } else {
                    alert("No trips to print");
                }
            });
    });
}