#!/usr/bin/env python3
"""Extract names, section labels and window-object mappings for saved forms.

Usage: python3 scripts/extract-dynamic-form-catalog.py '/path/to/Dynamic Form dump.csv' --layouts /path/to/all.json

Only identities, captions and order are carried into the host. The layout
catalog enriches the CSV with tdt_dform_window_obj → subform relationships.
"""

import argparse
import csv
import gzip
import hashlib
import io
import json
import sys
from pathlib import Path


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dump", type=Path, help="Dynamic Form dump.csv or its gzip archive")
    embedded = Path(__file__).resolve().parents[3] / "data/mois-raw-dynamic-layouts/all.json"
    parser.add_argument("--layouts", type=Path, default=embedded if embedded.is_file() else None)
    args = parser.parse_args()
    data = args.dump.read_bytes()
    if args.dump.suffix == ".gz":
        data = gzip.decompress(data)
    layouts = {}
    if args.layouts:
        bundle = json.loads(args.layouts.read_text(encoding="utf-8"))
        if hashlib.sha256(data).hexdigest() != bundle["sourceSha256"]:
            parser.error("The layout catalog and the CSV dump do not have the same source hash")
        layouts = {item["formId"]: item for item in bundle["forms"]}
    else:
        print("CSV only. Pass --layouts to include window-object mappings.", file=sys.stderr)
    csv.field_size_limit(sys.maxsize)
    catalog: dict[str, dict[str, object]] = {}
    with io.StringIO(data.decode("utf-8-sig"), newline="") as source:
        for row in csv.DictReader(source):
            form_id = row["formid"].strip()
            if not form_id:
                continue
            form = catalog.setdefault(form_id, {
                "title": row["formtitle"].strip(),
                "group": row["formgroup"].strip(),
                "sections": {},
            })
            section_id = row["subformid"].strip()
            section_name = row["sectionname"].strip()
            if section_id and section_name:
                form["sections"][section_id] = section_name
    if args.layouts and set(layouts) != set(catalog):
        parser.error("Window IDs differ between the layout catalog and the CSV dump")
    for form_id, form in catalog.items():
        layout = layouts.get(form_id)
        ids = [s["subformId"] for s in layout["sections"]] if layout else list(form["sections"])
        if set(ids) != set(form["sections"]):
            parser.error(f"Section IDs differ in window {form_id}")
        # JS enumerates integer keys numerically, even if the JSON is ordered.
        if ids != sorted(ids, key=int):
            form["sectionOrder"] = ids
        if not layout:
            continue
        aliases = {obj: sub for obj, sub in layout["windowObjects"].items() if obj != sub}
        if any(sub not in ids or obj in ids for obj, sub in aliases.items()):
            parser.error(f"Unknown or ambiguous section reference in window {form_id}")
        if aliases:
            form["windowObjects"] = aliases
    output = Path(__file__).resolve().parents[1] / "src/data/legacy-dynamic-form-catalog.json"
    output.write_text(json.dumps(dict(sorted(catalog.items(), key=lambda item: int(item[0]))), indent=2) + "\n")
    print(f"{len(catalog)} forms -> {output}")


if __name__ == "__main__":
    main()
