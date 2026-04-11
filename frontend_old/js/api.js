const API = "http://127.0.0.1:5000";

export async function getPackets() {
    try {
        const res = await fetch(API + "/packets");
        if (!res.ok) throw new Error("Failed to fetch packets");
        return await res.json();
    } catch (err) {
        console.error("Packets Error:", err);
        return [];
    }
}

export async function getAlerts() {
    try {
        const res = await fetch(API + "/alerts");
        if (!res.ok) throw new Error("Failed to fetch alerts");
        return await res.json();
    } catch (err) {
        console.error("Alerts Error:", err);
        return [];
    }
}