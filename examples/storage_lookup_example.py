# storage_lookup_example.py
def find_zone(tag):
    zones = {"mic": "A2", "cable": "B1", "stand": "C3"}
    # Return a clear fallback when a tag is absent.
    return zones.get(tag, "Unknown tag")

print(find_zone("mic"))
