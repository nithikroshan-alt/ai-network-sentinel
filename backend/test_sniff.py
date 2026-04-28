from scapy.all import sniff
print("Starting sniff test...")
pkts = sniff(count=1, timeout=5)
print(f"Sniffed {len(pkts)} packets.")
