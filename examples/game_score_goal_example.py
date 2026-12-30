# game_score_goal_example.py
def count_ready(scores, target):
    # Start with no qualifying players.
    ready = 0
    for score in scores:
        if score >= target:
            ready += 1
    return ready

print(count_ready([4, 10, 12, 7], 10))
