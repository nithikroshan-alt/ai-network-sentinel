from db import getDb

def insert_packet(packet, client_id=1):
    conn = getDb()
    cursor = conn.cursor()
    query = """
    INSERT INTO packet_logs
    (src_ip, dst_ip, protocol, port, packet_length, packet_rate, flags, country, timestamp, client_id)
    VALUES(%s, %s, %s, %s, %s, %s, %s, %s, NOW(), %s)"""
    values = (
        packet["src_ip"],
        packet["dst_ip"],
        packet["protocol"],
        packet["port"],
        packet["packet_length"],
        packet["packet_rate"],
        packet["flags"],
        packet["country"],
        client_id
    )
    cursor.execute(query, values)
    conn.commit()
    packet_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return packet_id

def insert_traffic_log(packet_id, final_verdict, packet):
    conn = getDb()
    cursor = conn.cursor()
    status = "BLOCKED" if final_verdict == "SUSPICIOUS" else "ALLOWED"
    query = """
    INSERT INTO traffic_log
    (packet_id, ai_verdict, status) VALUES(%s, %s, %s)"""
    cursor.execute(query, (packet_id, final_verdict, status))
    conn.commit()
    log_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return log_id

def insert_alert(log_id, packet):
    conn = getDb()
    cursor = conn.cursor()
    reason = f"High threat score from {packet['country']}"
    query = """
    INSERT INTO alerts
    (suspicious_ip, reason, time)
    VALUES(%s, %s, NOW())
    """
    cursor.execute(query, (packet['src_ip'], reason))
    conn.commit()
    alert_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return alert_id

def get_all_packets():
    conn = getDb()
    cursor = conn.cursor(dictionary=True)
    query = """SELECT p.packet_id AS id,
    p.src_ip,
    p.dst_ip,
    p.protocol,
    p.packet_length AS size,
    p.timestamp,
    p.country,
    t.ai_verdict AS status
FROM packet_logs p
JOIN traffic_log t ON p.packet_id = t.packet_id
ORDER BY p.timestamp DESC
LIMIT 50
"""
    cursor.execute(query)
    data = cursor.fetchall()
    cursor.close()
    conn.close()
    return data 

def get_all_alerts():
    conn = getDb()
    cursor = conn.cursor(dictionary=True)
    query = "SELECT * FROM alerts ORDER BY time DESC LIMIT 100"
    cursor.execute(query)
    data = cursor.fetchall()
    cursor.close()
    conn.close()
    return data