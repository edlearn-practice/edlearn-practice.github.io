# music_label_example.py
def clean_label(raw):
    # Remove outer spaces, then standardize case.
    return raw.strip().upper()

print(clean_label("  rehearsal-2 "))
