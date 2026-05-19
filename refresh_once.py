from __future__ import annotations

import auto_refresh_source as watcher


source = watcher.find_source_workbook()
watcher.rebuild_dashboard(source)
print("Dashboard refreshed.")
