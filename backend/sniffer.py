import threading
import queue
import time
import requests
from scapy.all import sniff, IP, TCP, UDP
import random
from functools import lru_cache
import state_bridge

packet_queue = queue.Queue()

@lru_cache(maxsize=1024)
def get_country_from_ip(ip):
    """Fetch country from IP using ip-api.com, caching the result to avoid rate limits."""
    # Private network ranges don't have a public country
    if ip.startswith("192.168.") or ip.startswith("10.") or ip.startswith("172.") or ip == "127.0.0.1":
        return "Local Network"
    try:
        response = requests.get(f"http://ip-api.com/json/{ip}", timeout=2).json()
        if response.get("status") == "success":
            return response.get("country", "Unknown")
    except Exception:
        pass
    return "Unknown"

def packet_callback(packet):
    """Callback executed for each sniffed packet."""
    if not state_bridge.get_running():
        return

    # We only care about IP packets for this dashboard
    if IP not in packet:
        return

    ip_layer = packet[IP]
    src_ip = ip_layer.src
    dst_ip = ip_layer.dst

    protocol = "Unknown"
    port = 0
    flags = "None"

    if TCP in packet:
        protocol = "TCP"
        port = packet[TCP].dport
        flags_int = packet[TCP].flags
        
        flags = str(flags_int) 
    elif UDP in packet:
        protocol = "UDP"
        port = packet[UDP].dport
    
   
    packet_length = len(packet)
    packet_rate = random.randint(500, 2000) 

   
    country = get_country_from_ip(src_ip)

    packet_data = {
        "src_ip": src_ip,
        "dst_ip": dst_ip,
        "protocol": protocol,
        "port": port,
        "packet_length": packet_length,
        "packet_rate": packet_rate,
        "flags": flags,
        "country": country
    }
    
    # Add to the queue
    packet_queue.put(packet_data)

def start_sniffing():
    """Start sniffing in a background thread."""
    def sniffer_thread():
        # store=False prevents scapy from keeping all packets in memory (memory leak)
        sniff(prn=packet_callback, store=False)
    
    t = threading.Thread(target=sniffer_thread, daemon=True)
    t.start()

def capture_packet(timeout=0.5):
    """Pop a packet from the queue. Blocks until a packet is available or timeout hits."""
    try:
        return packet_queue.get(block=True, timeout=timeout)
    except queue.Empty:
        return None

def push_mock_packet():
    """Generate and push a synthetic packet for simulation."""
    mock_ips = ["192.168.1.10", "10.0.0.5", "172.16.0.2", "8.8.8.8", "45.33.22.11"]
    mock_countries = ["USA", "Germany", "India", "Russia", "China"]
    
    packet_data = {
        "src_ip": random.choice(mock_ips),
        "dst_ip": "192.168.1.1",
        "protocol": random.choice(["TCP", "UDP", "ICMP"]),
        "port": random.choice([80, 443, 22, 53, 3306]),
        "packet_length": random.randint(40, 1500),
        "packet_rate": random.randint(500, 2000),
        "flags": "S",
        "country": random.choice(mock_countries)
    }
    packet_queue.put(packet_data)
