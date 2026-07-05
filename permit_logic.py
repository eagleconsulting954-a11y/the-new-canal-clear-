"""Delay-risk and schedule-impact calculations for permits."""
import json
from datetime import date, datetime
from pathlib import Path

from models import TERMINAL_STATUSES

RULES_PATH = Path(__file__).parent / "data" / "jurisdiction_rules.json"

APPROACHING_THRESHOLD = 0.75  # >= this fraction of typical timeline used = approaching


def load_jurisdiction_rules():
    with open(RULES_PATH) as f:
        return json.load(f)


def get_typical_days(rules, jurisdiction, permit_type):
    entry = rules.get(jurisdiction, {}).get(permit_type)
    return entry["typical_review_days"] if entry else None


def _parse_date(value):
    if isinstance(value, date):
        return value
    return datetime.strptime(value, "%Y-%m-%d").date()


def assess_project(project, rules, today=None):
    """Return project dict enriched with elapsed_days, typical_days, risk_ratio,
    risk_level, and schedule_impact_days."""
    today = today or date.today()
    submission_date = _parse_date(project["submission_date"])
    elapsed_days = (today - submission_date).days

    typical_days = get_typical_days(
        rules, project["jurisdiction"], project["permit_type"]
    )

    result = dict(project)
    result["elapsed_days"] = elapsed_days
    result["typical_days"] = typical_days

    if project["status"] in TERMINAL_STATUSES:
        result["risk_level"] = "Closed"
        result["risk_ratio"] = None
        result["schedule_impact_days"] = 0
        return result

    if typical_days is None:
        result["risk_level"] = "Unknown"
        result["risk_ratio"] = None
        result["schedule_impact_days"] = 0
        return result

    risk_ratio = elapsed_days / typical_days
    result["risk_ratio"] = risk_ratio

    if risk_ratio >= 1.0:
        result["risk_level"] = "Delayed"
        result["schedule_impact_days"] = elapsed_days - typical_days
    elif risk_ratio >= APPROACHING_THRESHOLD:
        result["risk_level"] = "Approaching Deadline"
        result["schedule_impact_days"] = 0
    else:
        result["risk_level"] = "On Track"
        result["schedule_impact_days"] = 0

    return result


_RISK_SORT_ORDER = {
    "Delayed": 0,
    "Approaching Deadline": 1,
    "Unknown": 2,
    "On Track": 3,
    "Closed": 4,
}


def assess_all_projects(projects, rules, today=None):
    assessed = [assess_project(p, rules, today=today) for p in projects]
    assessed.sort(
        key=lambda p: (
            _RISK_SORT_ORDER.get(p["risk_level"], 99),
            -(p["risk_ratio"] or 0),
        )
    )
    return assessed
