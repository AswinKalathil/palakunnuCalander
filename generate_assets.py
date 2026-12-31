import json
import re
from datetime import datetime
from pathlib import Path


ROOT = Path(__file__).resolve().parent
ASSET_PATTERN = re.compile(r"(?P<date>\d{4}-\d{2}-\d{2})(?P<background>-bg)?\.jpg$")


def main():
    images = {}
    for path in (ROOT / "assets").rglob("*.jpg"):
        match = ASSET_PATTERN.fullmatch(path.name)
        if not match:
            continue
        date = match.group("date")
        datetime.strptime(date, "%Y-%m-%d")
        field = "bg" if match.group("background") else "image"
        images.setdefault(date, {})[field] = path.relative_to(ROOT).as_posix()

    output = ROOT / "data" / "images.json"
    output.write_text(
        json.dumps(dict(sorted(images.items())), ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
