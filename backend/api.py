from flask import Flask, jsonify
from db import getDb
from flask_cors import CORS
from repository import get_all_packets, get_all_alerts
import threading
import time
import main
from werkzeug.security import generate_password_hash, check_password_hash
from flask import request
import requests
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*", "methods": ["GET", "POST", "OPTIONS"], "allow_headers": ["Content-Type", "Authorization"]}})


db_lock = threading.Lock()


@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({"error": "Username and password required"}), 400

    conn = getDb()
    cursor = conn.cursor()
    
    try:
        cursor.execute("SELECT id FROM users WHERE username = %s", (username,))
        if cursor.fetchone():
            return jsonify({"error": "Username already exists"}), 400
            
        hashed_pw = generate_password_hash(password)
        cursor.execute("INSERT INTO users (username, password_hash) VALUES (%s, %s)", (username, hashed_pw))
        conn.commit()
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cursor.close()
        conn.close()

    return jsonify({"message": "Registration successful"}), 201

@app.route('/api/login', methods=['POST'])
def do_login():
    data = request.json
    username = data.get('username')
    password = data.get('password')

    conn = getDb()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE username = %s", (username,))
    user = cursor.fetchone()
    cursor.close()
    conn.close()

    if user and check_password_hash(user['password_hash'], password):
        return jsonify({"message": "Login successful", "user_id": user['id'], "username": user['username']}), 200
    
    return jsonify({"error": "Invalid username or password"}), 401


@app.route('/api/google-login', methods=['POST'])
def google_login():
    data = request.json
    token = data.get('token')

    if not token:
        return jsonify({"error": "Token is required"}), 400

    try:
        # Verify the ID token
        resp = requests.get(f"https://oauth2.googleapis.com/tokeninfo?id_token={token}")
        if resp.status_code != 200:
            return jsonify({"error": "Invalid Google token"}), 401
        
        user_info = resp.json()
        email = user_info.get('email')
        google_id = user_info.get('sub')
        name = user_info.get('name', email.split('@')[0])

        conn = getDb()
        cursor = conn.cursor(dictionary=True)
        
        cursor.execute("SELECT * FROM users WHERE google_id = %s OR email = %s", (google_id, email))
        user = cursor.fetchone()

        if not user:
            cursor.execute(
                "INSERT INTO users (username, google_id, email, password_hash) VALUES (%s, %s, %s, %s)",
                (name, google_id, email, "") 
            )
            conn.commit()
            cursor.execute("SELECT * FROM users WHERE google_id = %s", (google_id,))
            user = cursor.fetchone()

        cursor.close()
        conn.close()

        return jsonify({
            "message": "Login successful",
            "user_id": user['id'],
            "username": user['username'],
            "email": user['email']
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


import state
import state_bridge

def auto_generate():
    while True:
        try:
            if state_bridge.get_running():
                with db_lock:
                    main.detection_pipeline()
        except Exception as e:
            print(f"Error in auto_generate thread: {e}")
        time.sleep(0.1)



@app.route("/")
def home():
    return "AI Network Threat Detection API Running"


@app.route('/api/start', methods=['POST'])
def start_generation():
    state_bridge.set_running(True)
    return {"message": "Generation started"}


@app.route('/api/pause', methods=['POST'])
def pause_generation():
    state_bridge.set_running(False)
    return {"message": "Generation paused"}


@app.route('/api/clear', methods=['POST'])
def clear_logs():
    was_running = state_bridge.get_running()
    state_bridge.set_running(False)
    state.generation_id += 1  
    
    from sniffer import packet_queue
    while not packet_queue.empty():
        try:
            packet_queue.get_nowait()
        except:
            break
            
    time.sleep(0.1) 

    with db_lock:
        conn = getDb()
        cursor = conn.cursor()

        try:
            cursor.execute("SET FOREIGN_KEY_CHECKS = 0")
            cursor.execute("TRUNCATE TABLE alerts")
            cursor.execute("TRUNCATE TABLE traffic_log")
            cursor.execute("TRUNCATE TABLE packet_logs")
            cursor.execute("SET FOREIGN_KEY_CHECKS = 1")
            conn.commit()
            print("Successfully truncated all data tables and reset IDs.")
        except Exception as e:
            import traceback
            print("CRITICAL ERROR during clear_logs:")
            traceback.print_exc()
            conn.rollback()
            return {"error": str(e)}, 500
        finally:
            cursor.close()
            conn.close()

    state_bridge.set_running(False)
    return {"message": "Logs cleared and simulation paused"}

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
    import threading
    from sniffer import start_sniffing
    start_sniffing()
    threading.Thread(target=auto_generate, daemon=True).start()
    app.run(debug=False, host="0.0.0.0", port=5000)