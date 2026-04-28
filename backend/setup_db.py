from db import getDb

def setup():
    conn = getDb()
    cursor = conn.cursor()
    
    # Drop tables to revert to old schema
    cursor.execute("SET FOREIGN_KEY_CHECKS = 0")
    tables = ["alerts", "traffic_log", "packet_logs", "ips", "countries", "protocols"]
    for table in tables:
        cursor.execute(f"DROP TABLE IF EXISTS {table}")
    cursor.execute("SET FOREIGN_KEY_CHECKS = 1")

    # Original users table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        google_id VARCHAR(255) UNIQUE,
        email VARCHAR(255) UNIQUE
    )
    """)

    # Original packet_logs table (flat)
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS packet_logs (
        packet_id INT AUTO_INCREMENT PRIMARY KEY,
        src_ip VARCHAR(255),
        dst_ip VARCHAR(255),
        protocol VARCHAR(255),
        port INT,
        packet_length INT,
        packet_rate FLOAT,
        flags VARCHAR(100),
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
        country VARCHAR(255),
        client_id INT
    )
    """)

    # Original traffic_log table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS traffic_log (
        log_id INT AUTO_INCREMENT PRIMARY KEY,
        packet_id INT,
        ai_verdict VARCHAR(255),
        status VARCHAR(255),
        FOREIGN KEY (packet_id) REFERENCES packet_logs(packet_id)
    )
    """)

    # Original alerts table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS alerts (
        alert_id INT AUTO_INCREMENT PRIMARY KEY,
        suspicious_ip VARCHAR(255),
        reason VARCHAR(255),
        time DATETIME DEFAULT CURRENT_TIMESTAMP
    )
    """)
    
    conn.commit()
    print("Successfully restored original schema in network_threat_db!")
    
    cursor.close()
    conn.close()

if __name__ == "__main__":
    setup()
