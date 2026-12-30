# supply_bins_example.py
def count_ready_bins(counts, minimum):
    # Start with no bins counted.
    ready = 0
    # Check each recorded item count.
    for count in counts:
        if count >= minimum:
            ready += 1
    return ready

bins = [2, 5, 7, 3]
print(count_ready_bins(bins, 5))
