function normalMode() {
    document.getElementById("water").innerText = "42";
    document.getElementById("flow").innerText = "0.8";
    document.getElementById("protection").innerText = "Standby";

    document.getElementById("status").innerText =
        "System Operating Normally";

    document.getElementById("status").className =
        "status normal";

    document.getElementById("alert").innerText =
        "No flood warning. Water conditions are normal.";
}

function warningMode() {
    document.getElementById("water").innerText = "78";
    document.getElementById("flow").innerText = "1.9";
    document.getElementById("protection").innerText =
        "Protection Ready";

    document.getElementById("status").innerText =
        "Warning! High Water Level Detected";

    document.getElementById("status").className =
        "status warning";

    document.getElementById("alert").innerText =
        "Alert! Water level is rising. Prepare protection mode.";
}

function floodMode() {
    document.getElementById("water").innerText = "94";
    document.getElementById("flow").innerText = "3.2";
    document.getElementById("protection").innerText =
        "Activated (Demo)";

    document.getElementById("status").innerText =
        "FLOOD RISK DETECTED!";

    document.getElementById("status").className =
        "status danger";

    document.getElementById("alert").innerText =
        "Flood risk! Simulated protection mode activated.";
}

// Simulated collection basket status
document.getElementById("progressBar").style.width = "82%";
document.getElementById("capacity").innerText = "82";
