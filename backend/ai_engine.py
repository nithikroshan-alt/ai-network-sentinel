import subprocess
import json

def analyze_packet(packet):
    prompt = f""" You are a cybersecurity analysis AI
    Analyze the following network packet metadata and determine if it is NORMAL or SUSPICIOUS
    
    Packet details:
    Source IP: {packet['src_ip']}
    Destination IP: {packet['dst_ip']}
    Protocol: {packet['protocol']}
    Port: {packet['port']}
    packet_length:{packet['packet_length']}
    packet_rate:{packet['packet_rate']}
    Flags: {packet['flags']}
    country: {packet['country']}
    Respond ONLY in JSON format like this:

{{
"verdict": "NORMAL or SUSPICIOUS",
"confidence": number between 0 and 100
}}
"""
    try:
        result = subprocess.run(
            ["ollama", "run", "llama3"],
            input = prompt.encode(),
            stdout = subprocess.PIPE,
            stderr = subprocess.PIPE
        )
        output = result.stdout.decode()
        start = output.find("{")
        end = output.rfind("}") + 1
        
        json_data = output[start:end]
        parsed = json.loads(json_data)
        verdict = parsed.get("verdict")
        confidence = int(parsed["confidence"])

        return verdict, confidence

    except Exception:
        return "NORMAL", 50
