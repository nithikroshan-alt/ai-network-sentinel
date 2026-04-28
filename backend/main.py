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
from threading import Semaphore
import state
import state_bridge
ai_limit = Semaphore(5)

def run_ai(packet, packet_id, thread_gen_id):
    if not state_bridge.get_running():
        return

    ai_verdict, ai_confidence = analyze_packet(packet)

    if not state_bridge.get_running() or thread_gen_id != state.generation_id:
        return

    conn = getDb()
    cursor = conn.cursor()
    cursor.execute("SELECT packet_id FROM packet_logs WHERE packet_id=%s", (packet_id,))
    exists = cursor.fetchone()
    if not exists:
        cursor.close()
        conn.close()
        return  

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


def detection_pipeline():
    from sniffer import push_mock_packet
    packet = capture_packet()
    
    if packet is None:
        # Fallback to simulation if no real packets are captured
        push_mock_packet()
        packet = capture_packet()
    
    if packet is None:
        return None # Should not happen now
    
    
    current_gen = state.generation_id

    ai_verdict = "NORMAL"
    ai_confidence = 50

    threat_score = calculate_threat_score(packet, ai_confidence)
    severity = classify_severity(threat_score)

    final_verdict = "SUSPICIOUS" if threat_score >= 70 else "NORMAL"

    packet_id = insert_packet(packet)
    log_id = insert_traffic_log(packet_id, final_verdict, packet)

    if final_verdict == "SUSPICIOUS":
        insert_alert(log_id, packet)
    
    if random.random() < 0.3:   
        if ai_limit.acquire(blocking=False):
            def task():
                try:
                    run_ai(packet, packet_id, current_gen)
                finally:
                    ai_limit.release()
            threading.Thread(target=task).start()

    return {
        "packet": packet,
        "final_verdict": final_verdict,
        "threat_score": threat_score,
        "severity": severity
    }
