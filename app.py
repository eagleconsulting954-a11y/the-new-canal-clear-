"""Permit & Bid Management Agent - prototype Flask app."""
import csv
import io

from flask import Flask, redirect, render_template, request, url_for

import bid_logic
import models
import permit_logic
import seed_data

app = Flask(__name__)


@app.before_request
def _ensure_ready():
    models.init_db()
    seed_data.seed()


@app.route("/")
def permit_board():
    rules = permit_logic.load_jurisdiction_rules()
    projects = models.get_projects()
    assessed = permit_logic.assess_all_projects(projects, rules)
    return render_template("permit_board.html", projects=assessed)


@app.route("/projects/add", methods=["GET", "POST"])
def add_project():
    rules = permit_logic.load_jurisdiction_rules()
    jurisdictions = {j: list(v.keys()) for j, v in rules.items() if not j.startswith("_")}

    if request.method == "POST":
        models.add_project(
            request.form["name"].strip(),
            request.form["jurisdiction"],
            request.form["permit_type"],
            request.form["submission_date"],
            request.form["status"],
        )
        return redirect(url_for("permit_board"))

    return render_template(
        "add_project.html",
        jurisdictions=jurisdictions,
        statuses=models.VALID_STATUSES,
    )


@app.route("/projects/upload", methods=["POST"])
def upload_projects_csv():
    file = request.files.get("csv_file")
    if file and file.filename:
        stream = io.StringIO(file.stream.read().decode("utf-8"))
        for row in csv.DictReader(stream):
            models.add_project(
                row["name"].strip(),
                row["jurisdiction"].strip(),
                row["permit_type"].strip(),
                row["submission_date"].strip(),
                row["status"].strip(),
            )
    return redirect(url_for("permit_board"))


@app.route("/bids")
def bid_board():
    packages = models.get_trade_packages()
    selected = request.args.get("trade_package") or (packages[0] if packages else None)
    table = None
    if selected:
        bids = models.get_bids_for_package(selected)
        table = bid_logic.build_leveling_table(bids)
    return render_template(
        "bid_board.html",
        packages=packages,
        selected=selected,
        table=table,
        outlier_pct=int(bid_logic.OUTLIER_THRESHOLD * 100),
    )


@app.route("/bids/add", methods=["GET", "POST"])
def add_bid():
    packages = models.get_trade_packages()

    if request.method == "POST":
        trade_package = request.form.get("new_trade_package", "").strip() or request.form.get(
            "trade_package", ""
        )
        descriptions = request.form.getlist("line_item_description")
        amounts = request.form.getlist("line_item_amount")
        line_items = [
            (desc.strip(), float(amt))
            for desc, amt in zip(descriptions, amounts)
            if desc.strip() and amt.strip()
        ]
        exclusions_raw = request.form.get("exclusions", "")
        exclusions = [line.strip() for line in exclusions_raw.splitlines() if line.strip()]

        models.add_bid(
            trade_package,
            request.form["subcontractor_name"].strip(),
            line_items,
            exclusions,
        )
        return redirect(url_for("bid_board", trade_package=trade_package))

    return render_template("add_bid.html", packages=packages)


if __name__ == "__main__":
    app.run(debug=True)
