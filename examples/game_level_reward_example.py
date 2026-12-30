# game_level_reward_example.py
def level_reward(level):
    rewards = {"cave": 10, "forest": 20, "tower": 35}
    # Unknown levels must not award points.
    return rewards.get(level, 0)

print(level_reward("cave"))
