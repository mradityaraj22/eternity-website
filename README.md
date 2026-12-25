# ETERNITY

**Ideas deserve experiments.**

ETERNITY is where I turn questions into computational investigations and publish what happens, including what fails. This repository is Project 000: the website itself.

I'm Aditya Raj, from Patna. I study AI and Computer Science at the University of Edinburgh. This is an independent student project and is not affiliated with or endorsed by the university.

## Status

Building. The site is not live yet.

| No. | Investigation | Status |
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

`npm run check` runs every check: lint, types, astronomy, private data and the build.

## The astronomy

Sun and Moon positions are calculated with [Astronomy Engine](https://github.com/cosinekitty/astronomy). `npm run check:sky` compares them with published values from NASA, the US Naval Observatory and JPL Horizons.

## AI tools

I use AI tools, including Claude, to help write code and text. I choose the questions and I am responsible for everything published here.
