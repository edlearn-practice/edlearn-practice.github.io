# media_queue_example.py
def next_job(jobs):
    # Check that there is an item before reading it.
    if len(jobs) == 0:
        return "Nothing queued"
    return jobs[0]

print(next_job(["Resize", "Caption", "Export"]))
