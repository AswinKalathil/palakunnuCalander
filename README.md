# Palakkunnu temple calendar
Run locally: `python3 -m http.server`, then open http://localhost:8000
Deploy: upload this folder to GitHub, then Settings → Pages → Deploy from a branch → main / root.
Before each deployment, update the version in the footer of `index.html`. When changing `style.css` or `app.js`, update the corresponding `?v=` value in `index.html`; when changing a year JSON file, update its `?v=` value in `app.js` and then update the `app.js` version in `index.html`. When changing JPG assets, run `python generate_assets.py`, update the `data/images.json` version in `app.js`, and commit the updated manifest.

## Editing
- `data/YEAR.json`: find a date such as "2027-03-16" and edit its fields.
- Add an event in `festivals`: {"name": "...", "category": "Temple event", "status": "verified"}
- In a month of `data/YEAR.json`, add date-number keys to `special_days` or `nearby_temple_special_days`; their text appears below the calendar and in that date's details.
- `yellow` highlights the cell; `red` makes the date red; `bg` is the path to a cell photo in assets/.
- To set a calendar-cell background, add `assets/YYYY/MM/YYYY-MM-DD-bg.jpg`.
- To show an image in a date's details, add `assets/YYYY/MM/YYYY-MM-DD.jpg`. Matching date images and backgrounds are discovered from `data/images.json`; dates without images do not trigger image requests. Run `python generate_assets.py` after adding, removing, or renaming JPG assets.
- Hijri day numbers use the [Kerala 2026](https://jathaka.com/tools/calendar/2026/) and [Kerala 2027](https://jathaka.com/tools/calendar/2027/) crescent-sighting calendars as the Kasaragod regional reference; unannounced month starts are estimates and local sightings may vary by a day.
- `poster` names an entry under `posters` at the top of the file.
- New year: add data/YEAR.json and list the year in data/years.json.

## Android widget
Point a web page widget app at https://USER.github.io/REPO/today.html
