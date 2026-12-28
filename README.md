# Palakkunnu temple calendar
Run locally: `python3 -m http.server`, then open http://localhost:8000
Deploy: upload this folder to GitHub, then Settings → Pages → Deploy from a branch → main / root.
Before each deployment, update the version in the footer of `index.html`. When changing `style.css`, also update its `?v=` value in `index.html` to avoid cached styles.

## Editing
- `data/YEAR.json`: find a date such as "2027-03-16" and edit its fields.
- Add an event in `festivals`: {"name": "...", "category": "Temple event", "status": "verified"}
- `yellow` highlights the cell; `red` makes the date red; `bg` is the path to a cell photo in assets/.
- To set a calendar-cell background, add `assets/YYYY/MM/YYYY-MM-DD-bg.jpg` and set that day's `bg` field to the matching path in `data/YEAR.json`.
- To show an image in a date's details, add its asset path to that day's `image` field in `data/YEAR.json`; only configured images are requested.
- Hijri day numbers use the [Kerala 2026](https://jathaka.com/tools/calendar/2026/) and [Kerala 2027](https://jathaka.com/tools/calendar/2027/) crescent-sighting calendars as the Kasaragod regional reference; unannounced month starts are estimates and local sightings may vary by a day.
- `poster` names an entry under `posters` at the top of the file.
- New year: add data/YEAR.json and list the year in data/years.json.

## Android widget
Point a web page widget app at https://USER.github.io/REPO/today.html
