// ==========================
// GLOBAL STATE
// ==========================
let trafficChart, threatChart;
let monitoringInterval = null;

// ==========================
// FETCH STATS FROM BACKEND
// ==========================
async function updateStats() {
    try {
        const packetsRes = await fetch("http://127.0.0.1:5000/packets");
        const packets = await packetsRes.json();

        const alertsRes = await fetch("http://127.0.0.1:5000/alerts");
        const alerts = await alertsRes.json();

        const total = packets.length;
        const normal = packets.filter(p => p.status === "NORMAL").length;
        const suspicious = packets.filter(p => p.status === "SUSPICIOUS").length;
        const alertCount = alerts.length;

        document.getElementById("totalPackets").innerText = total;
        document.getElementById("normalTraffic").innerText = normal;
        document.getElementById("suspiciousTraffic").innerText = suspicious;
        document.getElementById("alerts").innerText = alertCount;

        updateCharts(normal, suspicious, alertCount);

    } catch (err) {
        console.error("❌ Error updating stats:", err);
    }
}

// ==========================
// GENERATE TRAFFIC (CALL API)
// ==========================
async function generateTraffic() {
    try {
        await fetch("http://127.0.0.1:5000/generate", {
            method: "POST"
        });
    } catch (err) {
        console.error("❌ Generate failed:", err);
    }
}

// ==========================
// START / STOP MONITORING

// ==========================


function toggleMonitoring() {
    const btn = document.getElementById("generateBtn");

    if (monitoringInterval) {
        clearInterval(monitoringInterval);
        monitoringInterval = null;
        btn.innerText = "▶ Start Monitoring";
    } else {
        monitoringInterval = setInterval(() => {
            generateTraffic();
            updateStats();
        }, 1500);


    }
}

// ==========================
// CLEAR LOGS (FRONTEND RESET)
// ==========================
function clearLogs() {
    fetch("http://127.0.0.1:5000/clear", { method: "POST" }) // optional if you have
        .catch(() => {});

    // reset UI instantly
    document.getElementById("totalPackets").innerText = 0;
    document.getElementById("normalTraffic").innerText = 0;
    document.getElementById("suspiciousTraffic").innerText = 0;
    document.getElementById("alerts").innerText = 0;

    if (trafficChart) {
        trafficChart.data.labels = [];
        trafficChart.data.datasets.forEach(d => d.data = []);
        trafficChart.update();
    }

    if (threatChart) {
        threatChart.data.datasets[0].data = [0, 0, 0];
        threatChart.update();
    }
}

// ==========================
// INIT CHARTS
// ==========================
function initCharts() {
    const ctx1 = document.getElementById("trafficChart");
    const ctx2 = document.getElementById("threatChart");

    trafficChart = new Chart(ctx1, {
        type: "line",
        data: {
            labels: [],
            datasets: [{
                    label: "Alerts",
                    borderColor: "#ff4d6d",
                    data: [],
                    tension: 0.4
                },
                {
                    label: "Normal",
                    borderColor: "#4e73df",
                    data: [],
                    tension: 0.4
                },
                {
                    label: "Suspicious",
                    borderColor: "#00d4aa",
                    data: [],
                    tension: 0.4
                }
            ]
        }
    });

    threatChart = new Chart(ctx2, {
        type: "doughnut",
        data: {
            labels: ["Normal", "Suspicious", "Alerts"],
            datasets: [{
                data: [0, 0, 0],
                backgroundColor: ["#00d4aa", "#845ef7", "#ff4d6d"]
            }]
        }
    });
}

// ==========================
// UPDATE CHARTS
// ==========================
function updateCharts(normal, suspicious, alerts) {
    const time = new Date().toLocaleTimeString();

    trafficChart.data.labels.push(time);
    trafficChart.data.datasets[0].data.push(alerts);
    trafficChart.data.datasets[1].data.push(normal);
    trafficChart.data.datasets[2].data.push(suspicious);

    if (trafficChart.data.labels.length > 10) {
        trafficChart.data.labels.shift();
        trafficChart.data.datasets.forEach(d => d.data.shift());
    }

    trafficChart.update();

    threatChart.data.datasets[0].data = [normal, suspicious, alerts];
    threatChart.update();
}

// ==========================
// INIT
// ==========================
window.onload = () => {
    initCharts();
    updateStats();
};