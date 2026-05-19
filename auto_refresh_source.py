from __future__ import annotations

import json
import re
import time
from pathlib import Path

from openpyxl import load_workbook


ROOT = Path(__file__).resolve().parent
DATA_JSON = ROOT / "quality-dataset.generated.json"
DATA_JS = ROOT / "quality-dataset.generated.js"
SATISFACTION_JSON = ROOT / "satisfaction-dataset.generated.json"
SATISFACTION_JS = ROOT / "satisfaction-dataset.generated.js"
DASHBOARD = ROOT / "dashboard-single-file.html"
DASHBOARD_EASY = ROOT / "Dashboard.html"
VERSION_JSON = ROOT / "dashboard-version.json"
VERSION_JS = ROOT / "dashboard-version.js"
INDEX = ROOT / "index.html"
STYLES = ROOT / "styles.css"
SCRIPT = ROOT / "script.js"
LOG = ROOT / "auto-refresh.log"


def atomic_write(path: Path, content: str) -> None:
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(content, encoding="utf-8")
    temp.replace(path)


def log(message: str) -> None:
    stamp = time.strftime("%Y-%m-%d %H:%M:%S")
    with LOG.open("a", encoding="utf-8") as file:
        file.write(f"[{stamp}] {message}\n")


def find_source_workbook() -> Path:
    desktop = Path.home() / "Desktop"
    candidates = []
    for path in desktop.rglob("*.xlsx"):
        name = path.name.lower()
        full = str(path).lower()
        if path.name.startswith("~$"):
            continue
        if "2026" not in full:
            continue
        if "тусламж" in name and "чанар" in name and "шалгуур" in name:
            candidates.append(path)

    if not candidates:
        raise FileNotFoundError("2026 оны чанарын шалгуурын Excel файл олдсонгүй.")

    return max(candidates, key=lambda item: item.stat().st_mtime)


def find_satisfaction_workbook() -> Path | None:
    desktop = Path.home() / "Desktop"
    candidates = []
    for path in desktop.rglob("*.xlsx"):
        if path.name.startswith("~$"):
            continue
        name = path.name.lower()
        full = str(path).lower()
        if "2026" not in full:
            continue
        if "сэтгэл ханамжийн судалгаа нэгтгэл" in name:
            candidates.append(path)

    if not candidates:
        return None

    return max(candidates, key=lambda item: item.stat().st_mtime)


def read_preventive_satisfaction(source: Path | None) -> dict:
    fallback = {
        "m4": {
            "score": 96,
            "note": (
                "4 сар: нийт 15 хүн, дундаж оноо 4.47/5; сайн ба маш сайн үнэлгээ 96%. "
                "Дүгнэлт: мэдээлэл бүрэн өгөгдсөн, харилцаа ба шуурхай байдал 100% сайн/маш сайн."
            ),
        }
    }

    if source is None:
        return {"preventive": fallback}

    workbook = load_workbook(source, data_only=True, read_only=True)
    if "Урьдчилан сэргийлэх" not in workbook.sheetnames:
        return {"preventive": fallback}

    sheet = workbook["Урьдчилан сэргийлэх"]
    rows = list(sheet.iter_rows(values_only=True))
    people = None
    average = None
    positive = 0
    total = 0

    for row in rows:
        text = " ".join(str(value) for value in row if value not in (None, ""))
        if "Судалгаанд оролцсон хүний тоо" in text:
            people = next((value for value in row if isinstance(value, (int, float))), people)
        if "Ерөнхий үнэлгээний дундаж оноо" in text:
            average = next((value for value in row if isinstance(value, (int, float))), average)

        if row and row[0] in (None, "") and len(row) >= 8 and isinstance(row[2], (int, float)):
            if isinstance(row[3], (int, float)) and isinstance(row[4], (int, float)):
                total += int(row[2])
                positive += int(row[3]) + int(row[4])

    score = round((positive / total) * 100) if total else fallback["m4"]["score"]
    people_text = int(people) if isinstance(people, (int, float)) else 15
    average_text = f"{average:.2f}" if isinstance(average, (int, float)) else "4.47"
    payload = {
        "m4": {
            "score": score,
            "note": (
                f"4 сар: нийт {people_text} хүн, дундаж оноо {average_text}/5; "
                f"сайн ба маш сайн үнэлгээ {score}%. Дүгнэлт: мэдээлэл бүрэн өгөгдсөн, "
                "харилцаа ба шуурхай байдал 100% сайн/маш сайн."
            ),
        }
    }
    return {"preventive": payload, "source": source.name}


def read_quality_dataset(source: Path) -> list[dict]:
    workbook = load_workbook(source, data_only=True, read_only=True)
    result = []

    for sheet in workbook.worksheets:
        rows = list(sheet.iter_rows(values_only=True))
        month_cols = {}
        header_row_index = None

        for row_index, row in enumerate(rows[:8], start=1):
            found = []
            for col_index, value in enumerate(row, start=1):
                month = None
                if isinstance(value, (int, float)) and int(value) == value and 1 <= int(value) <= 12:
                    month = int(value)
                elif isinstance(value, str) and value.strip().isdigit() and 1 <= int(value.strip()) <= 12:
                    month = int(value.strip())
                if month:
                    found.append((month, col_index))
            if len(found) >= 8:
                header_row_index = row_index
                month_cols = dict(found)
                break

        if not month_cols or header_row_index is None:
            continue

        first_month_col = min(month_cols.values())
        section = "Тусламж үйлчилгээ"
        last_main = ""
        criteria = []

        for row in rows[header_row_index:]:
            pre_month = [row[index - 1] if index - 1 < len(row) else None for index in range(1, first_month_col)]
            month_values = [row[col - 1] if col - 1 < len(row) else None for col in month_cols.values()]
            if all(value in (None, "") for value in pre_month):
                continue

            has_month_data = any(value not in (None, "") for value in month_values)
            first = str(pre_month[0]).strip() if pre_month and pre_month[0] not in (None, "") else ""
            other_text = [str(value).strip() for value in pre_month[1:] if value not in (None, "")]

            if first and not other_text and not has_month_data and not re.match(r"^\d+(\.\d+)?$", first):
                section = first
                last_main = ""
                continue

            main = pre_month[1] if len(pre_month) > 1 else None
            sub = pre_month[2] if len(pre_month) > 2 else None

            if main not in (None, "") and not str(main).strip().replace(".", "", 1).isdigit():
                last_main = str(main).strip()

            parts = []
            if last_main:
                parts.append(last_main)
            if sub not in (None, "") and not str(sub).strip().replace(".", "", 1).isdigit():
                sub_text = str(sub).strip()
                if sub_text not in parts:
                    parts.append(sub_text)
            if not parts and main not in (None, "") and not str(main).strip().replace(".", "", 1).isdigit():
                parts.append(str(main).strip())

            label = " - ".join(parts).strip()
            if not label:
                continue

            monthly = {}
            for month, col in sorted(month_cols.items()):
                value = row[col - 1] if col - 1 < len(row) else None
                if value is None or value == "":
                    continue
                monthly[str(month)] = value

            criteria.append({"section": section, "name": label, "months": monthly})

        result.append({"department": sheet.title, "criteria": criteria})

    return result


def rebuild_dashboard(source: Path) -> None:
    dataset = read_quality_dataset(source)
    satisfaction_source = find_satisfaction_workbook()
    satisfaction = read_preventive_satisfaction(satisfaction_source)
    json_text = json.dumps(dataset, ensure_ascii=False, separators=(",", ":"))
    satisfaction_text = json.dumps(satisfaction, ensure_ascii=False, separators=(",", ":"))
    atomic_write(DATA_JSON, json_text)
    atomic_write(DATA_JS, f"window.qualityDataset = {json_text};\n")
    atomic_write(SATISFACTION_JSON, satisfaction_text)
    atomic_write(SATISFACTION_JS, f"window.satisfactionSurvey = {satisfaction_text};\n")

    html = INDEX.read_text(encoding="utf-8")
    css = STYLES.read_text(encoding="utf-8")
    data_js = DATA_JS.read_text(encoding="utf-8")
    satisfaction_js = SATISFACTION_JS.read_text(encoding="utf-8")
    script = SCRIPT.read_text(encoding="utf-8")

    html = html.replace('<link rel="stylesheet" href="styles.css" />', f"<style>\n{css}\n</style>")
    html = re.sub(
        r'<script src="quality-dataset\.generated\.js"></script>\s*(?:<script src="satisfaction-dataset\.generated\.js"></script>\s*)?<script src="script\.js"></script>',
        f"<script>\n{data_js}\n</script>\n    <script>\n{satisfaction_js}\n</script>\n    <script>\n{script}\n</script>",
        html,
    )
    atomic_write(DASHBOARD, html)
    atomic_write(DASHBOARD_EASY, html)
    version_payload = {
        "version": str(source.stat().st_mtime_ns)
        + "-"
        + str(satisfaction_source.stat().st_mtime_ns if satisfaction_source else 0),
        "updatedAt": time.strftime("%Y-%m-%d %H:%M:%S"),
        "source": source.name,
        "satisfactionSource": satisfaction_source.name if satisfaction_source else None,
    }
    atomic_write(VERSION_JSON, json.dumps(version_payload, ensure_ascii=False))
    atomic_write(
        VERSION_JS,
        f"window.dashboardVersion = {json.dumps(version_payload, ensure_ascii=False)};\n",
    )
    total = sum(len(item["criteria"]) for item in dataset)
    log(
        f"Dashboard refreshed from {source.name}"
        f" and {(satisfaction_source.name if satisfaction_source else 'no satisfaction workbook')}; "
        f"{len(dataset)} sheets, {total} criteria."
    )


def main() -> None:
    last_mtime = None
    last_satisfaction_mtime = None
    log("Auto refresh watcher started.")
    while True:
        try:
            source = find_source_workbook()
            satisfaction_source = find_satisfaction_workbook()
            mtime = source.stat().st_mtime
            satisfaction_mtime = satisfaction_source.stat().st_mtime if satisfaction_source else None
            if (
                last_mtime is None
                or mtime != last_mtime
                or satisfaction_mtime != last_satisfaction_mtime
            ):
                time.sleep(1.5)
                rebuild_dashboard(source)
                last_mtime = source.stat().st_mtime
                last_satisfaction_mtime = (
                    satisfaction_source.stat().st_mtime if satisfaction_source else None
                )
        except Exception as exc:
            log(f"Refresh error: {exc}")
        time.sleep(5)


if __name__ == "__main__":
    main()
