def calculate_threat_score(packet,ai_confidence ):
    score = 0
    if packet["packet_rate"]>1000:
        score += 30
    if packet["port"] not in[80,443,53]:
        score +=20
    if packet["flags"]=="SYN":
        score += 20
    score += int(ai_confidence*0.3)
    return min(score,100)
