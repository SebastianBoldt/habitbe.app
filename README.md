# habitbe.app

Static Website for my App [HabitBe](https://apps.apple.com/app/habit-tracker-habitbe/id1527811684)

https://habitbe.app

## Languages

`index.html` is the English page. The German page `de/index.html` is generated from it and the German texts in `i18n.js`:

    node build-de.js

Run it after every change to `index.html` or `i18n.js` and commit both pages. The review quotes stay as the users wrote them on both pages. `terms.html` exists in English only.

## Build

The pages load one prebuilt stylesheet, `site.css`, instead of Tailwind's browser script. After changing class names in `index.html`, `terms.html` or `i18n.js`, rebuild and commit the results:

    npm install
    npm run build

`npm run build` runs `build:css` (Tailwind into `site.css`, configured in `tailwind.config.js`) and `build:de` (`de/index.html`).

## Preview

The pages use absolute paths (`/site.css`, `/de/`), so open them through a local server:

    npm run dev

Then open http://localhost:4324 and http://localhost:4324/de/.

## Pictures

The pages show WebP copies of the screenshots (`habitbe-hero.webp` 1080 px wide, the three feature pictures 600 px wide), made with `cwebp -q 82 -resize <width> 0`. `habitbe-hero.png` stays as the link preview image (og:image).
