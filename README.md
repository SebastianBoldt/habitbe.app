# habitbe.app

Static Website for my App [HabitBe](https://apps.apple.com/app/habit-tracker-habitbe/id1527811684)

https://habitbe.app

## Languages

`index.html` is the English page. The German page `de/index.html` is generated from it and the German texts in `i18n.js`:

    node build-de.js

Run it after every change to `index.html` or `i18n.js` and commit both pages. The review quotes stay as the users wrote them on both pages. `terms.html` exists in English only.

## Preview

The pages use absolute paths (`/AppIcon.png`, `/de/`), so open them through a local server:

    python3 -m http.server 4324

Then open http://localhost:4324 and http://localhost:4324/de/.
