# game_health_status_example.py
def health_status(health):
    # Python takes the first true branch.
    if health == 0:
        return "Defeated"
    elif health <= 25:
        return "Low"
    elif health <= 60:
        return "Caution"
    else:
        return "Steady"

print(health_status(25))
