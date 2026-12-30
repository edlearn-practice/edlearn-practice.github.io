# label_job_example.py
sheets = 4
labels_per_sheet = 6
spares = 2
# Multiply first, then add spare labels.
total = sheets * labels_per_sheet + spares
print(total)
