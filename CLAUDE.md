@AGENTS.md

# ETERNITY website: project rules

Project 000 of ETERNITY, the public home for Aditya Raj's computational investigations.

## Authorship
- Aditya Raj is the only author of every commit and pull request.
- Never add Claude, or any AI tool, as author or co-author. No `Co-Authored-By` line and no "Generated with" line, in commits or pull requests.
- Commit with the GitHub noreply email set in this repository's local git config.

## Before every push
- Run `npm run check`. It runs lint, types, the astronomy check, the private data check and the build.
- Push small working steps to `main`. Never force-push.

## Content
- Write as "I", never "we". Short, human sentences.
- This is an independent student project. Never imply that the University of Edinburgh backs it.
- Nothing invented: no fake results, papers, numbers, quotes or people, and no "coming soon".
- Do not show a link until its target exists.
- Every equation shown must be real and relevant. Label anything that is not to scale.
- Never commit private files or other creators' media.

## Build
- Next.js App Router, TypeScript, Tailwind CSS. Investigations and log entries are content files.
- No database, login, CMS, cookies or analytics without asking Aditya.
- Mobile first. Must work with a keyboard, with reduced motion, and without JavaScript for the main content.
- All astronomy goes through `src/lib/sky.ts`. If it changes, `npm run check:sky` must still pass.
- Ask Aditya before going live, buying anything or changing the public design direction.
