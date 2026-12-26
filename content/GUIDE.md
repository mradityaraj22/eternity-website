# How to add things

Everything on the site comes from the files in this folder. You never need to touch the design.

## Add a log entry

Create a file in `content/log/`, for example `2027-01-10-first-result.md`:

```md
---
title: My first result was wrong
date: 2027-01-10
kind: Failure
investigation: "001"
---

Write what happened here.
```

- `kind` is one of: Update, Failure, Changed idea, Result.
- `investigation` is optional. It links the entry to that project.

## Add a project

Create a file in `content/investigations/`, for example `002-my-question.md`. The file name becomes the web address.

```md
---
number: "002"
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

### Links

Add these lines between the `---` marks only when the thing exists. Until then the card says "No code yet", "No paper yet" or "No video yet", and there is no link.

```md
code: https://github.com/...
paper: /papers/002-my-question.pdf
video: https://www.instagram.com/reel/...
```

Put the PDF itself in `public/papers/`.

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
investigation: "001"
pdf: /papers/001-shadows-of-time.pdf
---

The abstract goes here.
```

## Check and publish

```bash
npm run check
```

If a file has a mistake, the check stops and tells you which file and what is wrong. When it passes, commit and push.
