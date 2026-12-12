# portfoliov4

personal portfolio 

## features

- dark / light theme that follows your system by default
- manual theme toggle (click the moon/sun icon in the nav) — overrides system and is saved in localstorage
- smooth scroll with inertia (disabled if you have reduced motion turned on)
- custom cursor: dark dot on light mode, white dot on dark mode (auto hides on touch devices)
- responsive layout — works from 320px phones up to wide desktops
- photography grid that scales with screen width, click any photo to open the full-res image in a new tab
- mobile menu with slide-in animation
- fixed glassy pill navigation with blur

## how it's responsive

- uses css grid with `auto-fill` and `minmax()` so photos re-flow to however many fit
  - phones (≤ 380px): ~2 columns
  - phones (≤ 640px): 2–3 columns
  - tablets (641–900px): 3–4 columns
  - desktop (≥ 901px): 4–6 columns
- hero switches from 2-column (text + photo side by side) to 1-column (stacked) at 640px
- about section switches from 2 columns to 1 column at 640px
- navigation links hide on mobile, replaced by the hamburger menu
- font sizes use `clamp()` so headings shrink smoothly instead of jumping at breakpoints
- shell width caps at 1120px so content never gets too wide on big screens
- every image is `max-width: 100%` so nothing overflows on narrow screens

## files

- `index.html` — markup
- `styles.css` — all styles
- `script.js` — theme, menu, cursor, smooth scroll
- `hero.png` — portrait
- `logo.png` — favicon + nav logo
- `photography/01.png … 08.png` — gallery images

## running it

just open `index.html` in a browser, or serve the folder with any static file server.

no build step needed.

## notes

- tailwind is loaded from the play cdn, so it compiles classes in the browser. fine for a portfolio, but if you want faster loading later, switch to a pre-built css file.
- the custom cursor only turns on for devices with a real mouse pointer. it stays off on phones and for users with reduced-motion enabled.
- all content is plain html. to update the photo grid, edit the `<a>` tags in the photography section.

---

built by aayush sharma and deepseek. 

[remotikal, inc.](https://www.remotikal.com/)
