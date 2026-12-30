# music_tempo_category_example.py
def tempo_label(bpm):
    # Python takes the first true branch.
    if bpm == 0:
        return "No tempo"
    elif bpm <= 79:
        return "Slow"
    elif bpm <= 119:
        return "Steady"
    else:
        return "Fast"

print(tempo_label(79))
