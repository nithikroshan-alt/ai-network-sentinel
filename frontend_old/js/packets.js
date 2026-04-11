async function loadPackets() {
    try {
        console.log("Fetching packets...");

        const res = await fetch("http://127.0.0.1:5000/packets");
        let data = await res.json();

        console.log("API DATA:", data);

        const search = document.getElementById("searchInput").value.toLowerCase();
        const filter = document.getElementById("filterStatus").value;

        // 🔍 SEARCH + FILTER
        data = data.filter(p => {
            const matchSearch =
                p.src_ip.toLowerCase().includes(search) ||
                p.dst_ip.toLowerCase().includes(search) ||
                p.protocol.toLowerCase().includes(search);

            const matchFilter =
                filter === "all" || p.status.toLowerCase() === filter;

            return matchSearch && matchFilter;
        });

        const table = document.getElementById("packetLogsTable");
        table.innerHTML = "";

        data.forEach(p => {
            const row = `
                <tr>
                    <td>${p.id}</td>
                    <td>${new Date(p.timestamp).toLocaleTimeString()}</td>
                    <td>${p.src_ip}</td>
                    <td>${p.dst_ip}</td>
                    <td>${p.protocol}</td>
                    <td>${p.size} B</td>
                    <td>
                        <span class="status-badge ${p.status.toLowerCase()}">
                            ${p.status}
                        </span>
                    </td>
                </tr>
            `;
            table.innerHTML += row;
        });

    } catch (err) {
        console.log("Error loading packets:", err);
    }
}

// 🔁 AUTO REFRESH
setInterval(loadPackets, 5000);
loadPackets();

// 🎯 EVENTS
document.getElementById("searchInput").addEventListener("input", loadPackets);
document.getElementById("filterStatus").addEventListener("change", loadPackets);