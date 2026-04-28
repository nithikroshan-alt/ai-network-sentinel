import mysql.connector
import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

def getDb():
    return mysql.connector.connect(
        host = os.getenv("DB_HOST", "127.0.0.1"),
        user = os.getenv("DB_USER", "root"),
        password = os.getenv("DB_PASSWORD", "Tiger"),
        database = os.getenv("DB_NAME", "network_threat_db")
    )