# Palakkunnu temple calendar
Run locally: `python3 -m http.server`, then open http://localhost:8000
Deploy: upload this folder to GitHub, then Settings → Pages → Deploy from a branch → main / root.

## Editing
- `data/YEAR.json`: find a date such as "2027-03-16" and edit its fields.
- Add an event in `festivals`: {"name": "...", "category": "Temple event", "status": "verified"}
- `yellow` highlights the cell; `red` makes the date red; `bg` is a cell photo in assets/.
- Add `assets/YYYY/MM/YYYY-MM-DD-bg.jpg` to set that date's calendar-cell background automatically.
- Add `assets/YYYY/MM/YYYY-MM-DD.jpg` (or `.jpeg`, `.png`, `.webp`, `.gif`, `.avif`, or `.svg`) to show an image in that date's details.
- `poster` names an entry under `posters` at the top of the file.
- New year: add data/YEAR.json and list the year in data/years.json.

## Android widget
Point a web page widget app at https://USER.github.io/REPO/today.html
