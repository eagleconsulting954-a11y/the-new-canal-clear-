"""Loads synthetic sample data (8 projects, 1 trade package w/ 4 bids) on first run."""
import csv
import json
from pathlib import Path

import models

DATA_DIR = Path(__file__).parent / "data"


def seed():
    if models.is_seeded():
        return

    with open(DATA_DIR / "sample_projects.csv", newline="") as f:
        for row in csv.DictReader(f):
            models.add_project(
                row["name"],
                row["jurisdiction"],
                row["permit_type"],
                row["submission_date"],
                row["status"],
            )

    with open(DATA_DIR / "sample_bids.json") as f:
        payload = json.load(f)

    trade_package = payload["trade_package"]
    for bid in payload["bids"]:
        line_items = [(li["description"], li["amount"]) for li in bid["line_items"]]
        models.add_bid(
            trade_package,
            bid["subcontractor_name"],
            line_items,
            bid["exclusions"],
        )
