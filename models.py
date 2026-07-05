"""SQLite schema and data-access helpers for projects and bids."""
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "permit_bid.db"

VALID_STATUSES = [
    "Submitted",
    "In Review",
    "Additional Info Requested",
    "On Hold",
    "Approved",
    "Rejected",
]

TERMINAL_STATUSES = {"Approved", "Rejected"}


def get_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db():
    conn = get_connection()
    conn.executescript(
        """
        CREATE TABLE IF NOT EXISTS projects (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            jurisdiction TEXT NOT NULL,
            permit_type TEXT NOT NULL,
            submission_date TEXT NOT NULL,
            status TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS bids (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            trade_package TEXT NOT NULL,
            subcontractor_name TEXT NOT NULL,
            bid_amount REAL NOT NULL,
            exclusions TEXT NOT NULL DEFAULT ''
        );

        CREATE TABLE IF NOT EXISTS bid_line_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            bid_id INTEGER NOT NULL REFERENCES bids(id) ON DELETE CASCADE,
            description TEXT NOT NULL,
            amount REAL NOT NULL
        );
        """
    )
    conn.commit()
    conn.close()


def is_seeded():
    conn = get_connection()
    count = conn.execute("SELECT COUNT(*) AS c FROM projects").fetchone()["c"]
    conn.close()
    return count > 0


def add_project(name, jurisdiction, permit_type, submission_date, status):
    conn = get_connection()
    conn.execute(
        "INSERT INTO projects (name, jurisdiction, permit_type, submission_date, status) "
        "VALUES (?, ?, ?, ?, ?)",
        (name, jurisdiction, permit_type, submission_date, status),
    )
    conn.commit()
    conn.close()


def get_projects():
    conn = get_connection()
    rows = conn.execute("SELECT * FROM projects ORDER BY id").fetchall()
    conn.close()
    return [dict(r) for r in rows]


def add_bid(trade_package, subcontractor_name, line_items, exclusions):
    """line_items: list of (description, amount). exclusions: list of strings."""
    conn = get_connection()
    bid_amount = sum(amount for _, amount in line_items)
    cur = conn.execute(
        "INSERT INTO bids (trade_package, subcontractor_name, bid_amount, exclusions) "
        "VALUES (?, ?, ?, ?)",
        (trade_package, subcontractor_name, bid_amount, "\n".join(exclusions)),
    )
    bid_id = cur.lastrowid
    conn.executemany(
        "INSERT INTO bid_line_items (bid_id, description, amount) VALUES (?, ?, ?)",
        [(bid_id, desc, amount) for desc, amount in line_items],
    )
    conn.commit()
    conn.close()


def get_trade_packages():
    conn = get_connection()
    rows = conn.execute(
        "SELECT DISTINCT trade_package FROM bids ORDER BY trade_package"
    ).fetchall()
    conn.close()
    return [r["trade_package"] for r in rows]


def get_bids_for_package(trade_package):
    conn = get_connection()
    bid_rows = conn.execute(
        "SELECT * FROM bids WHERE trade_package = ? ORDER BY id",
        (trade_package,),
    ).fetchall()
    bids = []
    for b in bid_rows:
        items = conn.execute(
            "SELECT description, amount FROM bid_line_items WHERE bid_id = ? ORDER BY id",
            (b["id"],),
        ).fetchall()
        bids.append(
            {
                "id": b["id"],
                "subcontractor_name": b["subcontractor_name"],
                "bid_amount": b["bid_amount"],
                "exclusions": [e for e in b["exclusions"].split("\n") if e],
                "line_items": [dict(i) for i in items],
            }
        )
    conn.close()
    return bids
