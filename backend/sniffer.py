import random

def capture_packet():
    return {
        "src_ip": random.choice([
            "192.168.1.10",
            "8.8.8.8",
            "45.33.32.156"
        ]),
        "dst_ip": "192.168.1.100",
        "protocol": random.choice(["TCP", "UDP"]),
        "port": random.choice([80, 443, 53, 9999]),
        "packet_length": random.randint(100, 2000),
        "packet_rate": random.randint(500,2000),
        "flags": random.choice(["SYN", "ACK", "FIN"]),
        "country": random.choice(["USA", "China", "Germany"])
    }
