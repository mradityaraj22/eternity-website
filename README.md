# ETERNITY

**Ideas deserve experiments.**

ETERNITY is where I turn questions into computational investigations and publish what happens, including what fails. This repository is the website itself.

I'm Aditya Raj, from Patna. I study AI and Computer Science at The University of Edinburgh. This is an independent student project and is not affiliated with or endorsed by the university.

## Status

Live at [theeternity.vercel.app](https://theeternity.vercel.app), and still being built.

| No. | Project | Status | Paper |
| --- | --- | --- | --- |
| 001 | The Drift Limit | Published | [doi:10.5281/zenodo.25796771](https://doi.org/10.5281/zenodo.25796771) |
| 002 | Shadows of Time | Published | [doi:10.5281/zenodo.25646183](https://doi.org/10.5281/zenodo.25646183) |

**001 asks:** How accurately can a changing quantum computer be measured, however many shots are taken?

**002 asks:** Given an incomplete historical account of an eclipse, which real eclipse fits it best, and how certain can we be?

## Run it

Needs Node.js 24 or newer.

```bash
npm install
npm run dev
```

`npm run check` runs every check: lint, types, private data and the build.

## How it works

- Every project is a Markdown file in `content/`. [The guide](content/GUIDE.md) shows how to add one.
- Every project page explains its research from zero. The figures are drawn by `scripts/figures.py` from the results in the project repositories, and the picture of 001 by `scripts/drift_sea.py` from the real qubit data.
- The site is built with Next.js, TypeScript and Tailwind CSS. It has no database, cookies or analytics.
- The moving water on the first screen is a small WebGL shader laid over a photo. It stays still for anyone who prefers reduced motion.

## Copyright

© 2026 Aditya Raj. All rights reserved. You may read, link and quote with credit. Please ask before reusing anything more. See [LICENSE](LICENSE).

## Credit

The picture of 001 and three of its figures use data of [Proctor and others (2020)](https://doi.org/10.5281/zenodo.4033077), licence [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Coastlines: Natural Earth.

Photo by [Mike Enerio](https://unsplash.com/@mikeenerio) on [Unsplash](https://unsplash.com/photos/ocean-during-golden-hour-yPbBYE1pkHo).
