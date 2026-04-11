from flask import Flask, app, jsonify
import threading
from sniffer import capture_packet
from ai_engine import analyze_packet
from scoring_engine import calculate_threat_score
from severity import classify_severity
from repository import insert_packet, insert_traffic_log, insert_alert
from db import getDb
import time
import random 
from threading import  Semaphore
from api import packets, running
import api
ai_limit = Semaphore(5)


def run_ai(packet, packet_id, thread_gen_id):
    from api import running, generation_id

    # ❌ STOP if paused
    if not running:
        return

    ai_verdict, ai_confidence = analyze_packet(packet)

    # ❌ STOP if cleared OR paused
    if not running or thread_gen_id != api.generation_id:
        return

    conn = getDb()
    cursor = conn.cursor()
    cursor.execute("SELECT packet_id FROM packet_logs WHERE packet_id=%s", (packet_id,))
    exists = cursor.fetchone()
    if not exists:
        cursor.close()
        conn.close()
        return  # ❌ STOP — packet was cleared

    cursor.execute("""
        UPDATE traffic_log
        SET ai_verdict=%s
        WHERE packet_id=%s
    """, (ai_verdict, packet_id))

    if ai_verdict == "SUSPICIOUS":
        cursor.execute("""
            INSERT INTO alerts (suspicious_ip, reason, time)
            VALUES (%s, %s, NOW())
        """, (
            packet["src_ip"],
            f"AI detected threat from {packet['country']}"
        ))

    conn.commit()
    cursor.close()
    conn.close()

# ==========================
# 🔥 DETECTION PIPELINE
# ==========================
def detection_pipeline():
    packet = capture_packet()
    current_gen = api.generation_id


    ai_verdict = "NORMAL"
    ai_confidence = 50

    threat_score = calculate_threat_score(packet, ai_confidence)
    severity = classify_severity(threat_score)

    final_verdict = "SUSPICIOUS" if threat_score >= 70 else "NORMAL"

    packet_id = insert_packet(packet)
    log_id = insert_traffic_log(packet_id, final_verdict, packet)

    if final_verdict == "SUSPICIOUS":
        insert_alert(log_id, packet)
    if random.random() < 0.3:   # 30% packets go to AI
        threading.Thread(target=run_ai, args=(packet, packet_id)).start()

    
    threading.Thread(target=run_ai, args=(packet, packet_id)).start()

    return {
        "packet": packet,
        "final_verdict": final_verdict,
        "threat_score": threat_score,
        "severity": severity
    }

def auto_generate():
    while True:
        detection_pipeline()
        time.sleep(0.1)


if __name__ == "__main__":
    if running:
        threading.Thread(target=run_ai, args=(packets, packets)).start()
    app.run(debug=True, use_reloader=False)