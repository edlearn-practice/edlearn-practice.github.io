# station_label_example.py
def clean_label(raw):
    # Strip outer spaces, then standardize case.
    return raw.strip().upper()

print(clean_label("  bench-4 "))
