# ETERNITY

**Ideas deserve experiments.**

ETERNITY is where I turn questions into computational investigations and publish what happens, including what fails. This repository is Project 000: the website itself.

I'm Aditya Raj, from Patna. I study AI and Computer Science at The University of Edinburgh. This is an independent student project and is not affiliated with or endorsed by the university.

## Status

Live at [theeternity.vercel.app](https://theeternity.vercel.app), and still being built.

| No. | Project | Status |
| --- | --- | --- |
| 000 | ETERNITY, this website | Building |
| 001 | Shadows of Time | Proposed |

**001 asks:** Given an incomplete historical account of an eclipse, which real eclipse fits it best, and how certain can we be?

## Run it

Needs Node.js 24 or newer.

```bash
npm install
npm run dev
```

`npm run check` runs every check: lint, types, private data and the build.

## How it works

- Every project is a Markdown file in `content/`. [The guide](content/GUIDE.md) shows how to add one.
- The site is built with Next.js, TypeScript and Tailwind CSS. It has no database, cookies or analytics.
- The moving water on the first screen is a small WebGL shader laid over a photo. It stays still for anyone who prefers reduced motion.

## Copyright

© 2026 Aditya Raj. All rights reserved. You may read, link and quote with credit. Please ask before reusing anything more. See [LICENSE](LICENSE).

## Credit

Photo by [Mike Enerio](https://unsplash.com/@mikeenerio) on [Unsplash](https://unsplash.com/photos/ocean-during-golden-hour-yPbBYE1pkHo).
