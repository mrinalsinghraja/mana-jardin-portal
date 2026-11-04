#!/usr/bin/env python3
"""Build lib/water.json from the monthly meter-reading workbook.

Usage: python3 scripts/build_data.py "<path to .xlsx>" [start_year_of_first_column=2025]

Standard library only. Re-run each month after adding a new "<Month> Meter Reading"
column to the workbook; months are discovered from the header row.

Rules (keep in sync with the notes shown on the page):
- Old-style meters count in litres, new ones in kL (owner confirmed 2026-11-03).
  The unit is decided per month from the readings (>= 5000 means litres), because
  some flats were swapped part-way through the year. Everything is stored in kL.
- A month whose usage is negative, or that straddles a meter replacement
  (old six-digit reading followed by a near-zero one), is stored as null.
- Occupancy notes ("empty", "long absence", "vacated") are NOT exported.
"""
import json, re, sys, zipfile
import xml.etree.ElementTree as ET
from datetime import date

NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
LITRE_READING = 5000  # a reading this large can only be a litre-counting old meter
LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


def col_letters(ref):
    return re.sub(r"\d", "", ref)


def read_sheet(path):
    z = zipfile.ZipFile(path)
    shared = []
    if "xl/sharedStrings.xml" in z.namelist():
        for si in ET.fromstring(z.read("xl/sharedStrings.xml")).findall(NS + "si"):
            shared.append("".join(t.text or "" for t in si.iter(NS + "t")))
    root = ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
    rows = []
    for r in root.iter(NS + "row"):
        d = {}
        for c in r.findall(NS + "c"):
            v = c.find(NS + "v")
            if v is None:
                continue
            d[col_letters(c.get("r"))] = shared[int(v.text)] if c.get("t") == "s" else v.text
        rows.append(d)
    return rows


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    start_year = int(sys.argv[2]) if len(sys.argv) > 2 else 2025
    rows = read_sheet(sys.argv[1])
    head, body = rows[0], rows[1:]

    read_cols, type_cols = [], []
    for col, text in head.items():
        t = text.strip().lower()
        if t.endswith("meter reading"):
            read_cols.append((col, MONTHS.index(t[:3])))
        elif t == "meter type":
            type_cols.append(col)

    # attach a year to each reading column
    cols, year, prev = [], start_year, None
    for col, m in read_cols:
        if prev is not None and m < prev:
            year += 1
        cols.append((col, m, year))
        prev = m

    months = [{"key": f"{y}-{m + 1:02d}", "label": LABELS[m], "year": y} for _, m, y in cols[1:]]

    flats = []
    for d in body:
        fid = d.get("A")
        if not fid:
            continue
        readings = [float(d[c]) if c in d else None for c, _, _ in cols]
        use = []
        for a, b in zip(readings, readings[1:]):
            if a is None or b is None:
                use.append(None)
                continue
            # Old meters count in litres and carry big readings (100,000+); new meters
            # count in kL and stay small. Decide per month from the readings themselves,
            # so a flat that was swapped mid-year keeps its valid litre months.
            a_old, b_old = a >= LITRE_READING, b >= LITRE_READING
            if a_old != b_old:  # meter replaced between the two readings
                use.append(None)
                continue
            diff = b - a
            if diff < 0:
                use.append(None)
                continue
            use.append(round(diff / 1000 if a_old else diff, 2))
        old = readings[-1] is not None and readings[-1] >= LITRE_READING
        flats.append({"id": fid.strip(), "group": fid.split("-")[0].strip(), "meter": "old" if old else "new", "use": use})

    out = {
        "generated": date.today().isoformat(),
        "firstReading": f"{LABELS[cols[0][1]]} {cols[0][2]}",
        "months": months,
        "flats": flats,
    }
    with open("lib/water.json", "w") as f:
        json.dump(out, f, separators=(",", ":"))
    print(f"{len(flats)} flats, {len(months)} months -> lib/water.json")


main()
