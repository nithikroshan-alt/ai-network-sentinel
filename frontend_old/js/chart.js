const ctxLine = document.getElementById("trafficChart").getContext("2d");


const gradient = ctxLine.createLinearGradient(0, 0, 0, 300);
gradient.addColorStop(0, "rgba(0, 255, 255, 0.8)");
gradient.addColorStop(1, "rgba(138, 43, 226, 0.1)");


let lineChart = new Chart(ctxLine, {
    type: "line",
    data: {
        labels: [],
        datasets: [{
            label: "Traffic",
            data: [],
            borderColor: "#00f7ff",
            backgroundColor: gradient,
            fill: true,
            tension: 0.4,
            pointRadius: 3,
            pointBackgroundColor: "#00f7ff",
            borderWidth: 2
        }]
    },
    options: {
        responsive: true,

        animation: {
            duration: 1000,
            easing: "easeInOutQuart"
        },

        plugins: {
            legend: { display: false }
        },

        scales: {
            x: {
                ticks: { color: "#aaa" },
                grid: { color: "rgba(255,255,255,0.05)" }
            },
            y: {
                ticks: { color: "#aaa" },
                grid: { color: "rgba(255,255,255,0.05)" }
            }
        }
    }
});




const ctxPie = document.getElementById("threatChart").getContext("2d");

let pieChart = new Chart(ctxPie, {
    type: "doughnut",
    data: {
        labels: ["Normal", "Suspicious"],
        datasets: [{
            data: [0, 0],
            backgroundColor: [
                "#00ffcc",
                "#8a2be2"
            ],
            borderWidth: 0,
            hoverOffset: 10
        }]
    },
    options: {
        cutout: "70%",

        animation: {
            animateRotate: true,
            animateScale: true,
            duration: 1200,
            easing: "easeInOutQuart"
        },

        plugins: {
            legend: {
                labels: {
                    color: "#fff"
                }
            }
        }
    }
});



function updateLineChart(totalPackets) {
    const time = new Date().toLocaleTimeString();

    trafficChart.data.labels.push(time);
    trafficChart.data.datasets[0].data.push(totalPackets);

    // keep only last 10 points
    if (trafficChart.data.labels.length > 10) {
        trafficChart.data.labels.shift();
        trafficChart.data.datasets[0].data.shift();
    }

    trafficChart.update('active');
}


// 🥧 update pie chart
function updatePieChart(normal, suspicious) {
    threatChart.data.datasets[0].data = [normal, suspicious];
    threatChart.update();
}



async function loadStats() {
    try {
        const res = await fetch("http://127.0.0.1:5000/stats");
        const data = await res.json();

        console.log("STATS:", data);

        // update numbers
        document.getElementById("totalPackets").innerText = data.total;
        document.getElementById("suspiciousPackets").innerText = data.suspicious;
        document.getElementById("alertsCount").innerText = data.alerts;

        const normal = data.total - data.suspicious;

        // update charts
        updateLineChart(data.total);
        updatePieChart(normal, data.suspicious);

    } catch (err) {
        console.error("Stats error:", err);
    }
}




setInterval(loadStats, 2000);