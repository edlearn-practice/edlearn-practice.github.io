# museum_group_example.py
def group_label(guests):
    # Python takes the first true branch.
    if guests == 0:
        return "No group"
    elif guests <= 8:
        return "Small"
    elif guests <= 16:
        return "Medium"
    else:
        return "Large"

print(group_label(8))
