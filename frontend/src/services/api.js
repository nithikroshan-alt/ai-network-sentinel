const BASE = "http://127.0.0.1:5000";

export const getStats = async() => {
    const res = await fetch(`${BASE}/stats`);
    return res.json();
};