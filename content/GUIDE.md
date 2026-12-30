# How to add things

Everything on the site comes from the files in this folder. You never need to touch the design.

## Add a project

Create a file in `content/investigations/`, for example `003-my-question.md`. The file name becomes the web address.

```md
---
number: "003"
title: My question
status: Proposed
question: What exactly am I asking?
summary: Two or three sentences about the project.
---

## Why it matters

## Method

## Results

## Limitations
```

- Keep the quotes around the number.
- `status` is one of: Proposed, Researching, Building, Experimenting, Writing, Published.

### Writing a long page

- Every `##` heading goes into the list of contents by itself. The list appears when a page has more than five.
- A line that starts with `>` becomes a large takeaway.
- `<p class="formula">...</p>` shows a formula on its own line.
- A question that opens on a click:

```md
<details>
<summary>The question?</summary>

The answer.

</details>
```

- A figure goes on a line of its own: `![what it shows, for people who cannot see it](figure:003-name "The caption.")`. It needs two files, `content/figures/003-name.wide.svg` and `content/figures/003-name.narrow.svg` (for phones). `scripts/figures.py` draws them.

### Picture

The large picture at the top of a project is set by its number in `src/components/horizon.tsx`.

### Links

Add these lines between the `---` marks only when the thing exists. Until then the card says "No code yet", "No paper yet" or "No video yet", and there is no link.

```md
code: https://github.com/...
paper: /papers/003-my-question.pdf
video: https://www.instagram.com/reel/...
preprint: https://doi.org/...
journal: https://doi.org/...
```

Put the PDF itself in `public/papers/`. The `preprint` and `journal` buttons appear only once their line exists.

### Timeline

```md
timeline:
  - date: 2027-01-10
    text: Started reading.
```

## Add a paper page

Create a file in `content/papers/`. The Papers page and its menu link appear by themselves once the first file exists.

```md
---
title: Title of the paper
date: 2027-03-01
investigation: "002"
pdf: /papers/002-shadows-of-time.pdf
doi: 10.5281/zenodo.25646183
---

The abstract goes here.
```

The `doi` line is optional. With `investigation`, the paper links to its project page.

## Check and publish

```bash
npm run check
```

If a file has a mistake, the check stops and tells you which file and what is wrong. When it passes, commit and push.
