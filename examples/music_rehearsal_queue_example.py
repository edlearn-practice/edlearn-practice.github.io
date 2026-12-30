# music_rehearsal_queue_example.py
def next_activity(activities):
    # Check for an item before reading it.
    if len(activities) == 0:
        return "Nothing queued"
    return activities[0]

print(next_activity(["Warm-up", "Rhythm drill", "Review"]))
