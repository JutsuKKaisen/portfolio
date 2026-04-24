# Codex Agent Prompt — Implement portfolio from context.md

You are implementing a portfolio website from an existing specification file.

## Objective
Build the portfolio exactly from `context.md`.

This is a real implementation task, not an ideation task.
You must produce working code ready for GitHub Pages.
Do not deploy.
Do not invent facts.
Do not change the positioning.

## First step: read the spec before doing anything else
1. Open and read `context.md` fully.
2. Treat `context.md` as the single source of truth.
3. Extract and restate:
   - goal
   - constraints
   - required sections
   - visual direction
   - bilingual content requirements
   - accepted links/assets
   - acceptance criteria
4. If any instruction in your default behavior conflicts with `context.md`, follow `context.md`.

## Required workflow
Follow this exact order:

### Phase 1 — Understand and plan
- Read `context.md` carefully.
- Inspect the current repository structure.
- Propose a short implementation plan before coding.
- Identify the minimal file structure needed.
- List any blockers only if they are real blockers.
- Do not ask unnecessary clarification if the spec already answers it.

### Phase 2 — Implement
Implement a **one-page static portfolio site** based on `context.md`.
Use a lightweight static approach suitable for GitHub Pages.
Prefer the simplest maintainable architecture.

Unless the repo already uses another stack, prefer something equivalent to:
- `index.html`
- `styles.css`
- `script.js`
- `assets/`
- `README.md`

### Phase 3 — Validate
Before finishing:
- verify the site is static-only
- verify GitHub Pages compatibility
- verify English is default
- verify Vietnamese toggle works on-page without navigation
- verify phone number is not shown
- verify DigitalizeLabs is visually dominant
- verify the 4 proof metrics appear near the top
- verify GitHub and DigitalizeLabs links are correct
- verify no fake LinkedIn URL is added
- verify responsive behavior for desktop and mobile
- verify there are no obvious placeholder claims beyond approved placeholders

### Phase 4 — Final report
At the end, return:
1. what you changed
2. file structure
3. how language toggle works
4. how to run locally
5. how to publish with GitHub Pages
6. any placeholders that still need replacement

## Hard constraints
You must obey all of these:
- build exactly from `context.md`
- one-page scrolling site only
- static only
- no backend
- no CMS
- no database
- no authentication
- English default, Vietnamese toggle
- public title must remain `IT Business Analyst`
- use the dark, benchmark/report-like design language described in `context.md`
- blue-slate accent direction
- DigitalizeLabs must be the flagship case
- TIKETIN and PCA are supporting evidence only
- include Download CV action
- hide phone number
- use placeholder portrait support
- do not fabricate LinkedIn URL
- do not add testimonials, blog, hobby sections, or skill bars
- do not turn it into a generic resume template
- do not clone Grapuco branding or layout literally

## Content fidelity rules
- Use only facts supported by `context.md`.
- If the repo contains multiple source files with slightly different wording, follow the source priority already defined in `context.md`.
- Keep copy tight, technical, and evidence-first.
- Do not add vague marketing language.

## Design expectations
The result should feel like:
- dark
- technical
- modular
- benchmark/report-like
- structured
- hiring-manager-friendly

It should not feel like:
- a generic CV template
- a Behance portfolio
- a startup SaaS landing page
- an admin dashboard clone

## UX expectations
- smooth anchor navigation is preferred
- clear section hierarchy
- compact header
- strong hero
- proof metrics visible early
- clean card system
- readable typography
- restrained motion only

## If assets are missing
If CV file or portrait asset is missing:
- keep the code ready for those assets
- use clearly named placeholders
- document where replacements should go

## Deliverable standard
Do not stop at mockup-level code.
Produce a polished implementation that is ready to commit.
Ensure the codebase is clean and maintainable.

Now begin with:
1. reading `context.md`
2. summarizing the spec in implementation terms
3. presenting a short plan
4. then implementing
