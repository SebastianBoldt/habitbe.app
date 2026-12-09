// Tailwind build for habitbe.app. Colours point at the CSS variables in the pages.
// Build with: npm run build:css
const token = name => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
    // Every file that contains class names, including strings in the translations and scripts
    content: ['./index.html', './terms.html', './i18n.js', './build-de.js'],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
                mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
            },
            colors: {
                ink: token('ink'),       // page
                panel: token('panel'),   // raised surfaces
                strong: token('strong'), // headings
                text: token('text'),
                muted: token('muted'),
                dim: token('dim'),
                brand: token('brand'),   // HabitBe indigo: buttons, links, progress
                violet: token('violet'), // second colour of the HabitBe gradient
                star: token('star'),     // rating stars
                line: 'var(--line)',
            },
        },
    },
};
