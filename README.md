# Permit & Bid Management Agent (Prototype)

A lightweight Python + web prototype for construction project managers that
does two jobs in one dashboard:

1. **Permit tracking** — watch active permits across projects/jurisdictions
   and flag the ones trending toward a delay, with an estimate of the
   resulting schedule impact.
2. **Bid leveling** — normalize competing subcontractor bids for a trade
   package into a single side-by-side comparison, flagging missing scope,
   exclusions, and outlier line-item pricing.

This is an intentionally simple, dependency-light prototype meant to prove
out the workflow and data model, not a production estimating/permitting
system. See **Limitations & Disclaimers** below before trusting any number
it produces.

---

## Why this exists

Two of the most manual, error-prone jobs on a PM's desk are:

- Remembering how long a permit "should" take in a given jurisdiction, and
  noticing early enough that one is running long.
- Comparing four different subcontractors' bids that all scope, format, and
  exclude things differently, without silently letting a missing line item
  slip through.

This tool centralizes both into one place with a simple, auditable
calculation for each so a human can act on the flags — it does not attempt
to auto-approve, auto-award, or replace judgment.

---

## Features

### Permit tracking
- Enter active projects one at a time via a form, or bulk-upload a CSV
  (`project name, jurisdiction, permit type, submission date, status`).
- A jurisdiction rules table (`data/jurisdiction_rules.json`) holds the
  "typical" review timeline (in calendar days) for each
  jurisdiction + permit type combination.
- For every non-terminal permit (i.e. still `Submitted` / `In Review` /
  `Additional Info Requested` / `On Hold`), the app computes:
  - **Elapsed days** since submission.
  - **Risk ratio** = elapsed days ÷ typical timeline for that
    jurisdiction/permit type.
  - **Risk level**: `On Track` (< 75% of typical timeline used),
    `Approaching Deadline` (75%–100%), or `Delayed` (over 100%).
  - **Estimated schedule impact** = days elapsed beyond the typical
    timeline (i.e. how many calendar days the project start/milestone tied
    to this permit is likely to slip if the permit is the pacing item).
- The **permit status board** lists every project across every jurisdiction,
  sorted by risk (most delayed first).

### Bid leveling
- Enter a subcontractor's bid for a trade package via a form: subcontractor
  name, total bid amount, a list of scope line items with amounts, and a
  list of exclusions (free text).
- The **bid leveling table** is built automatically per trade package:
  - Rows = the union of every scope line item any subcontractor priced.
  - Columns = subcontractors.
  - Cells = the subcontractor's price for that line item, or a flagged
    **"Missing scope"** cell if they didn't price it at all.
  - Each line item's cells are compared against the median of the bids that
    did price it; any bid more than 25% above or below that median is
    flagged as an **outlier** (high or low).
  - Each subcontractor's stated exclusions are listed alongside their total,
    so missing scope and explicit exclusions are both visible at a glance.

### Dashboard
Two views, both server-rendered, no build step:
- `/` — Permit status board (all projects, sorted by delay risk).
- `/bids` — Trade-package picker + bid leveling comparison table.

### Synthetic sample data
Seeded on first run (see `data/`):
- **8 sample projects** across **3 jurisdictions** (`City of Rivertown`,
  `Maple County`, `Port Haven City`) with varied permit types and statuses
  (on track, approaching deadline, delayed, and one already approved).
- **1 sample trade package** (`Electrical — Riverside Mixed-Use`) with
  **4 competing subcontractor bids**, deliberately varied so the leveling
  table shows a missing line item, a stated exclusion, and at least one
  price outlier.

---

## Explicitly out of scope

- **No scraping or API integration with real municipal permitting
  portals.** All permit status updates are entered manually through the
  form or CSV upload. The data model is shaped so a per-jurisdiction
  connector (e.g. an Accela, eTRAKiT, or custom city API integration) could
  later populate the same `Project` records instead of the manual form —
  but no such integration exists here.
- No authentication/authorization, multi-user support, or audit trail.
- No persistence beyond a local SQLite file (see below) — this is a
  single-user prototype.

---

## Limitations & disclaimers (read this)

- **The jurisdiction review timelines in `data/jurisdiction_rules.json` are
  placeholder estimates**, loosely modeled on typical U.S. municipal permit
  review windows. They are clearly marked `"verified": false` and a
  `"source"` field of `"PLACEHOLDER - needs real per-jurisdiction
  verification"` in the JSON itself. **Do not use these numbers for real
  scheduling decisions** until someone has confirmed actual current review
  timelines with each real jurisdiction (many publish these; some don't and
  require a call to the permitting office).
- The "schedule impact" calculation is a simple linear "days over the
  typical timeline" estimate. It does not model permit expediting, resubmittal
  cycles, plan-review comment rounds, appeals, or dependencies between
  permits (e.g. a project needing both grading and building permits before
  it can start). Treat it as a rough early-warning signal, not a schedule.
- The outlier threshold in bid leveling (±25% of the line item median) is a
  reasonable default for a first pass, not a validated construction
  estimating rule. Adjust `OUTLIER_THRESHOLD` in `bid_logic.py` to taste.
- Bid leveling normalizes on line-item *labels* as typed by whoever enters
  the bid. It does not do fuzzy/semantic matching — "Panel upgrade" and
  "Electrical panel upgrade" will show up as two different rows. A real
  version would need a controlled scope-of-work taxonomy per trade.

---

## Architecture

```
├── app.py                  # Flask app, routes, request handling
├── models.py                # SQLite schema + data access helpers
├── permit_logic.py          # Elapsed time / risk / schedule impact calculations
├── bid_logic.py              # Bid leveling table construction + outlier detection
├── seed_data.py              # Loads synthetic sample data on first run
├── data/
│   ├── jurisdiction_rules.json   # Placeholder per-jurisdiction/permit-type timelines
│   ├── sample_projects.csv       # 8 synthetic projects, 3 jurisdictions
│   └── sample_bids.json          # 1 trade package, 4 synthetic subcontractor bids
├── templates/                # Jinja2 templates (server-rendered HTML)
│   ├── base.html
│   ├── permit_board.html
│   ├── add_project.html
│   ├── bid_board.html
│   └── add_bid.html
├── static/
│   └── style.css
├── requirements.txt
└── permit_bid.db              # SQLite file, created at runtime (gitignored)
```

**Stack**: Python 3.10+, [Flask](https://flask.palletsprojects.com/) for
routing/templating, SQLite (via the standard library `sqlite3`) for storage.
No JS framework — plain HTML forms + a little CSS. Chosen deliberately to
keep the prototype runnable with `pip install flask` and nothing else.

### Data model

**Project** (`projects` table)
| field | type | notes |
|---|---|---|
| id | int, PK | |
| name | text | |
| jurisdiction | text | must match a key in `jurisdiction_rules.json` |
| permit_type | text | must match a permit type under that jurisdiction |
| submission_date | date (`YYYY-MM-DD`) | |
| status | text | `Submitted`, `In Review`, `Additional Info Requested`, `On Hold`, `Approved`, `Rejected` |

**Bid** (`bids` table) + **BidLineItem** (`bid_line_items` table)
| field | type | notes |
|---|---|---|
| trade_package | text | groups competing bids together |
| subcontractor_name | text | |
| bid_amount | numeric | subcontractor-stated total |
| exclusions | text | free-text list, newline-separated |
| line_items | 1:many | `(description, amount)` pairs |

### Jurisdiction rules format

```json
{
  "City of Rivertown": {
    "Building Permit": {
      "typical_review_days": 30,
      "verified": false,
      "source": "PLACEHOLDER - needs real per-jurisdiction verification"
    }
  }
}
```

---

## Running it

```bash
pip install -r requirements.txt
python app.py
```

Then open http://127.0.0.1:5000/ in a browser. On first run the app creates
`permit_bid.db` (SQLite) and seeds it with the synthetic sample data
described above. Delete `permit_bid.db` and restart to reseed from scratch.

- Add a project: **Permit Board → Add Project** (or bulk-upload a CSV with
  columns `name,jurisdiction,permit_type,submission_date,status`).
- Add a bid: **Bid Leveling → Add Bid**, pick/enter a trade package name,
  fill in scope line items and any exclusions.

---

## Possible next steps

- Per-jurisdiction API/portal connectors that write into the same
  `projects` table the manual form uses today (e.g. poll an Accela/eTRAKiT
  endpoint and upsert status + last-updated date).
- Confirm real review timelines with each jurisdiction and mark
  `"verified": true` in `jurisdiction_rules.json` once confirmed.
- Permit dependency modeling (e.g. grading permit blocks building permit)
  so schedule impact accounts for chained approvals.
- Scope-of-work taxonomy/autocomplete for bid line items so leveling isn't
  sensitive to free-text label differences.
- User accounts, multi-project-team access, and an audit trail of status
  changes.
