from flask import Flask, jsonify
from db import getDb
from flask_cors import CORS
from main import detection_pipeline
from repository import get_all_packets, get_all_alerts
import threading
import time

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# 🔥 CONTROL FLAG
running = True
generation_id = 0
# ==========================
# AUTO GENERATION THREAD
# ==========================
def auto_generate():
    global running
    while True:
        if running:
            detection_pipeline()
        time.sleep(0.1)

# START THREAD
threading.Thread(target=auto_generate, daemon=True).start()

# ==========================
# ROUTES
# ==========================

@app.route("/")
def home():
    return "AI Network Threat Detection API Running"

# 🔥 START GENERATION
@app.route('/api/start', methods=['POST'])
def start_generation():
    global running
    running = True
    return {"message": "Generation started"}

# 🔥 PAUSE GENERATION
@app.route('/api/pause', methods=['POST'])
def pause_generation():
    global running
    running = False
    return {"message": "Generation paused"}

# 🔥 CLEAR LOGS
@app.route('/api/clear', methods=['POST'])
def clear_logs():
    global generation_id
    generation_id += 1  # 🔥 invalidate old threads

    conn = getDb()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM alerts")
    cursor.execute("DELETE FROM traffic_log")
    cursor.execute("DELETE FROM packet_logs")

    conn.commit()
    cursor.close()
    conn.close()

    return {"message": "Logs cleared"}

# 🔥 GET STATS
@app.route('/api/stats')
def get_stats():
    conn = getDb()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT COUNT(*) AS total FROM packet_logs")
    total = cursor.fetchone()["total"]

    cursor.execute("SELECT COUNT(*) AS suspicious FROM traffic_log WHERE ai_verdict='SUSPICIOUS'")
    suspicious = cursor.fetchone()["suspicious"]

    cursor.execute("SELECT COUNT(*) AS alerts FROM alerts")
    alerts = cursor.fetchone()["alerts"]

    return {
        "total": total,
        "suspicious": suspicious,
        "alerts": alerts
    }

# 🔥 PACKETS
@app.route("/api/packets")
def packets():
    return jsonify(get_all_packets())

# 🔥 ALERTS
@app.route("/api/alerts")
def alerts():
    return jsonify(get_all_alerts())

if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)