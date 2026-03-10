// scanner.js — handles QR code / passport scanning

function scanPassport() {
    const input = document.getElementById("passport");
    // simulate scanning for demo
    const scannedValue = "SCANNED-" + Math.floor(Math.random() * 100000);
    input.value = scannedValue;
    alert("Passport scanned: " + scannedValue);
}

// Optional: bind scan button
const scanBtn = document.getElementById("scanBtn");
if (scanBtn) {
    scanBtn.addEventListener("click", scanPassport);
}