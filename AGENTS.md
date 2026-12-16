# AGENTS.md

Single source of truth for humans and AI agents working on this repo. If this file and the code
disagree, the code wins: fix this file.

## Purpose

Static portfolio landing for **AnotadorTruco** (separate repo, `LorenGrz/AnotadorTruco`): a
minimalist truco score keeper with matches in boxes of five, games to 15 or 30 with malas and
buenas, and the full rulebook. This repo has **no logic of its own**: it shows real screenshots of
the live game and links to the game (https://lorengrz.github.io/AnotadorTruco/) and its repo. The
page is in Spanish (rioplatense). Live: https://lorengrz.github.io/landing-anotadortruco/

Sibling repos of the same pattern: `landing-humandetector`, `landing-booklibre`, `landing-prioria`
and the other `landing-*` repos.

## Map

| Path | What it holds |
|---|---|
| `app/layout.tsx` | Fonts (Young Serif, Instrument Sans via `next/font`), head tags (title, description, Open Graph, Twitter, icon, theme-color, `page-type`/`site-kind` metas), the motion layer's CSS and head scripts |
| `app/page.tsx` | The page: header, hero (`score-30`), three steps (`settings`), features as text-only cards (`score-15`), screenshots (`rules`, `palitos`, `winner`), closing footer |
| `app/globals.css` | The game's Noche and Papel palettes as CSS tokens, the section box (one section per screen), buttons |
| `tailwind.config.ts` | The same palette as Tailwind colours, kept in sync by hand with the game's `app/globals.css` |
| `components/PhoneShot.tsx` | A screenshot in a phone frame |
| `components/KitMotion.tsx` | Loads `motion.js` and the moments loader after hydration |
| `lib/base.ts` | `BASE` (the basePath for `public/` files) and the outside URLs |
| `public/capturas/` | Real 390x844 screenshots of the live game (https://lorengrz.github.io/AnotadorTruco/), WebP at 600px wide; every picture of the game on the page is one of these |
| `public/assets/` | Unchanged copies of the taste kit: `motion/` (hero entrance, hover, press) and `moments/` (the `line-carries-colour` moment on the features section) |
| `public/og.jpg`, `public/icon.svg`, `public/icon-192.png` | Share image (a screenshot) and the game's own icons |

## Stack and decisions

- Next.js 16 App Router with `output: 'export'`, `images.unoptimized`, `trailingSlash`, and
  `basePath: '/landing-anotadortruco'` only under GitHub Actions. `next/image` and plain tags do not
  prefix the basePath for `public/` files: use `BASE` from `lib/base.ts`.
- Tailwind CSS 3, TypeScript strict, npm with `package-lock.json`.
- The look is the game's own: palette and type come from AnotadorTruco.
- The game appears only in real screenshots: no HTML drawings or mocks of its UI, and every claim
  on the page is checked against the app repo.
- The taste kit files in `public/assets/` stay unchanged copies (its gate compares them with the
  skill). They change the DOM, so `KitMotion` loads them after React hydrates.
- Next 16 has no `next lint`: `npm run lint` runs ESLint with `eslint-config-next`.

## Commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies (Node 22) |
| `npm run dev` | Dev server at `localhost:3000` |
| `npm run build` | Static export to `out/` |
| `npm run lint` | ESLint |

## Deploy

`.github/workflows/deploy.yml` runs on every push to `master` (and by hand): Node 22, `npm ci`,
`npm run build`, then deploys `./out` to GitHub Pages.

## Workflow

- Base branch `master`; work on a branch and merge into `master` (merging deploys).
- Conventional Commits.
- Screenshots of the live game: capture at 390x844 after playing a few points, save as WebP in
  `public/capturas/`, real `alt` text and no captions.
- `.taste-skill/` and `shots/` are local tool output and stay out of git.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->
