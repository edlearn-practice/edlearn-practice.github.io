# game_inventory_example.py
def first_item(items):
    # Check the list before accessing a position.
    if len(items) == 0:
        return "Empty inventory"
    return items[0]

print(first_item(["Key", "Potion", "Map"]))
