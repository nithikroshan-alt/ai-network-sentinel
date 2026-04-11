import mysql.connector
def getDb():
    return mysql.connector.connect(
        host = "Localhost",
        user = "root",
        password = "Tiger",
        database = "network_threat_db"
        
    )
    