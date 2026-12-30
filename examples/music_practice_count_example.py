# music_practice_count_example.py
def count_goal_sessions(minutes, goal):
    # Start with no qualifying sessions.
    ready = 0
    for duration in minutes:
        # Equality counts as meeting the goal.
        if duration >= goal:
            ready += 1
    return ready

sessions = [10, 15, 20, 5]
print(count_goal_sessions(sessions, 15))
