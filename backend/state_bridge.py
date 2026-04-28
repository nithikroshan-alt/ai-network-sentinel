import state
import os

# Robust path handling for cross-module reliability
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
RUNNING_FILE = os.path.join(BASE_DIR, ".simulation_running")

def set_running(value):
    state.running = value
    with open(RUNNING_FILE, "w") as f:
        f.write("1" if value else "0")

def get_running():
    if not os.path.exists(RUNNING_FILE):
        return state.running
    with open(RUNNING_FILE, "r") as f:
        return f.read().strip() == "1"
