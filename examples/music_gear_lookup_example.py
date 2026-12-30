# music_gear_lookup_example.py
def find_zone(gear):
    zones = {"guitar": "A2", "keys": "B1", "drums": "C3"}
    # Use a fallback if the label is missing.
    return zones.get(gear, "Unknown gear")

print(find_zone("guitar"))
