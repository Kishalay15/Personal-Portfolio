# Personal Portfolio

A single-page portfolio for Kishalay Lahiri, styled like a GitHub profile README in a gruvbox terminal theme.

Live site: https://personal-portfolio-wheat-kappa.vercel.app

## Features

- GitHub-profile style layout with a gruvbox terminal theme.
- Light and dark modes. The theme follows the system setting until you toggle it.
- Animated pixel sunset with a pause button.
- Respects reduced motion: the sunset shows a still image, and scroll and blink animations are turned off.
- Mobile menu.
- Sections fade and rise into view as you scroll.

## Stack

- React 19
- Vite 6
- Tailwind CSS 4
- JetBrains Mono (via `@fontsource-variable/jetbrains-mono`)
- ESLint 9

## Running locally

```sh
npm install
npm run dev     # start the dev server
npm run build   # production build into dist/
npm run lint    # run ESLint
```

## Project layout

- `src/data.js`: all page content (experience, projects, stack, contact links).
- `src/index.css`: theme colours for light and dark mode.
- `src/assets/pixel.js`: pixel art icons.
- `src/App.jsx` and `src/components/`: page sections, navbar, theme toggle and sunset.
- `public/`: resume PDF, photo, favicon, and the sunset images (animated and still, for each theme).
- `public/My_main_Resume.pdf`: the resume that the navbar downloads.

## Deployment

Vercel builds the site from the `master` branch.
