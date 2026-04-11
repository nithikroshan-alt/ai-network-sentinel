async function loadAlerts() {
    try {
        console.log("Fetching alerts...");

        const res = await fetch("http://127.0.0.1:5000/alerts");
        const data = await res.json();

        console.log("ALERT DATA:", data);

        const container = document.getElementById("alertsContainer");
        container.innerHTML = "";

        // ✅ UPDATE STATS
        document.getElementById("totalAlerts").innerText = data.length;

        let high = 0;
        let medium = 0;

        data.forEach(alert => {
            if (alert.reason.includes("High")) high++;
            else medium++;
        });

        document.getElementById("highAlerts").innerText = high;
        document.getElementById("mediumAlerts").innerText = medium;
        document.getElementById("resolvedAlerts").innerText = 0;

        // ✅ SHOW ALERTS
        if (data.length === 0) {
            container.innerHTML = "<p>No alerts 🚀</p>";
            return;
        }

        data.forEach(alert => {

            const severity = alert.reason.includes("High") ? "high" : "medium";

            const card = `
        <div class="alert-card ${severity}">
            
            <!-- HEADER (FIXED) -->
            <div class="alert-header">
                <h3>🚨 Threat Detected</h3>
            </div>

            <!-- MESSAGE -->
            <p>${alert.reason}</p>

            <!-- DETAILS -->
            <div class="alert-details">
                <span><b>IP:</b> ${alert.suspicious_ip}</span>
                <span><b>Time:</b> ${new Date(alert.time).toLocaleString()}</span>
            </div>

            <!-- ACTIONS -->
            <div class="alert-actions">
                <button class="btn success">Resolve</button>
                <button class="btn danger">Dismiss</button>
            </div>

        </div>
    `;

            container.innerHTML += card;
        });

    } catch (err) {
        console.log("Error loading alerts:", err);
    }
}


loadAlerts();
setInterval(loadAlerts, 5000);