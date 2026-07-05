"""Bid leveling table construction and outlier detection."""
from statistics import median

OUTLIER_THRESHOLD = 0.25  # +/- 25% of the line item median


def build_leveling_table(bids):
    """bids: list of {subcontractor_name, bid_amount, exclusions, line_items:[{description, amount}]}.

    Returns:
        {
            "subcontractors": [name, ...],
            "rows": [
                {
                    "description": str,
                    "cells": {sub_name: {"amount": float|None, "missing": bool, "outlier": "high"|"low"|None}},
                    "median": float,
                },
                ...
            ],
            "totals": {sub_name: bid_amount},
            "exclusions": {sub_name: [str, ...]},
        }
    """
    subcontractors = [b["subcontractor_name"] for b in bids]

    # Union of every line item description across all bids, preserving first-seen order.
    descriptions = []
    seen = set()
    for b in bids:
        for item in b["line_items"]:
            if item["description"] not in seen:
                seen.add(item["description"])
                descriptions.append(item["description"])

    # description -> {sub_name: amount}
    amounts_by_desc = {desc: {} for desc in descriptions}
    for b in bids:
        for item in b["line_items"]:
            amounts_by_desc[item["description"]][b["subcontractor_name"]] = item["amount"]

    rows = []
    for desc in descriptions:
        sub_amounts = amounts_by_desc[desc]
        priced_values = list(sub_amounts.values())
        row_median = median(priced_values) if priced_values else None

        cells = {}
        for sub in subcontractors:
            if sub not in sub_amounts:
                cells[sub] = {"amount": None, "missing": True, "outlier": None}
                continue

            amount = sub_amounts[sub]
            outlier = None
            if row_median:
                deviation = (amount - row_median) / row_median
                if deviation > OUTLIER_THRESHOLD:
                    outlier = "high"
                elif deviation < -OUTLIER_THRESHOLD:
                    outlier = "low"
            cells[sub] = {"amount": amount, "missing": False, "outlier": outlier}

        rows.append({"description": desc, "cells": cells, "median": row_median})

    totals = {b["subcontractor_name"]: b["bid_amount"] for b in bids}
    exclusions = {b["subcontractor_name"]: b["exclusions"] for b in bids}

    return {
        "subcontractors": subcontractors,
        "rows": rows,
        "totals": totals,
        "exclusions": exclusions,
    }
