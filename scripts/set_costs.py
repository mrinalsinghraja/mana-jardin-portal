#!/usr/bin/env python3
"""Add or update one month of bills in lib/costs.json.

Usage:
  python3 scripts/set_costs.py 2026-09 tankers=20 borewellPower=18000 stpVendor=45000 stpConsumables=12000

All amounts are rupees. `tankers` is how many tankers came that month. Optional:
tankerRate=1500 (rupees per tanker, default 1500). Re-run with the same month to correct it.
"""
import json, re, sys

KEYS = {"tankers", "tankerRate", "borewellPower", "stpVendor", "stpConsumables"}
REQUIRED = {"tankers", "borewellPower", "stpVendor", "stpConsumables"}

if len(sys.argv) < 3 or not re.fullmatch(r"\d{4}-\d{2}", sys.argv[1]):
    sys.exit(__doc__)
month, entry = sys.argv[1], {}
for arg in sys.argv[2:]:
    k, _, v = arg.partition("=")
    if k not in KEYS:
        sys.exit(f"Unknown field {k!r}. Fields: {sorted(KEYS)}")
    try:
        entry[k] = float(v) if "." in v else int(v)
    except ValueError:
        sys.exit(f"{k} must be a number, got {v!r}")
    if entry[k] < 0:
        sys.exit(f"{k} cannot be negative")
missing = REQUIRED - entry.keys()
if missing:
    sys.exit(f"Missing: {sorted(missing)} (use 0 where nothing was paid)")

path = "lib/costs.json"
data = json.load(open(path))
data[month] = entry
json.dump(dict(sorted(data.items())), open(path, "w"), indent=2)
open(path, "a").write("\n")
print(f"{month}: {entry}")
