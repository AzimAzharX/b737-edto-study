# B737 EDTO Study Hub

**Standalone, offline-first course and quiz web app** based on references from the user's supplied MAB manuals. Independent study aid; not affiliated with or endorsed by an airline and **not for operational use**.

## Features

- 24 EDTO lessons including Boeing FCOM 1/2 and FCTM cross-checks and five EDTO 1 simulator modules
- 106 multiple-choice quiz questions with immediate scoring at submission, answer review, explanations and manual references
- Module-based practice, custom-length quizzes (5–100), a 20-question mock exam, bookmarks and previously missed question review
- Flip flashcards, illustrated EDTO flight-flow timeline and glossary
- Interactive EDTO 1 simulator phase timeline, sample OFP fuel comparison, 20 cockpit indication cards and conceptual standby electrical diagram
- Offline graphics with reduced-motion support; historical simulator data is study-only
- Completion tracking, local score history, light/dark themes and import/export JSON backup
- Installable offline Progressive Web App (PWA), works on mobile, iPad and desktop
- Static GitHub Pages publishing workflow, no server, accounts or database

## Deploy to GitHub Pages

The repository contains the complete study app plus editable source. In GitHub, go to Settings → Pages → Build and deployment, choose **Deploy from a branch**, and select **main / (root)**. The app is entirely static; GitHub Pages requires no server or build workflow.

The content is a personal study aid. Only publish with permission to share the source-derived material.

## Run locally

The app at the repository root is completely self-contained, with no CDN JavaScript or external runtime dependencies. Serve the folder over HTTP (PWA/service worker requires a secure context or localhost):

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Modify lesson or quiz content

Content is in `src/data.js`, UI in `src/main.jsx`, style in `src/style.css`, and local rendering code in `src/runtime.js`. The deployable bundle is `app.js`, produced by the build script. For local development:

```bash
npm install
npm run build
```

Then refresh the static page. GitHub Pages serves the already-built files, so **it does not need npm on the server**.

## Install for offline use

Open the published website once while online. On iPhone/iPad Safari choose Share → Add to Home Screen; on desktop use the browser's Install app menu if offered. Core files are pre-cached. Scores/progress are in local browser storage and do not automatically sync between devices. Export a backup before clearing website data.

## Manual reference editions

- MAB FO Operations Manual Part A, **rev 10.3.0**, dated **10 Mar 2026**, EDTO §8.5 and critical fuel §8.1.7.7.
- MAB FO OM-B Supplementary Operations Manual B737, **rev 05.3.0**, dated **10 Mar 2026**, EDTO Chapter 1.
- MAB B737-800 QRH Operational Information §4, **OI.4.1–OI.4.7**, supplied edition generally dated 1 Oct 2024, with OI.4.2 dated 5 Apr 2025.

- Boeing B737 NG FCOM Vol. 1 Rev 29, Vol. 2 supplied edition (30 Mar 2026).
- Boeing FCTM NG/MAX Rev 12 (27 Feb 2026).
- MABA B737-800 Training Manual Issue 8 Rev 0 (24 Sep 2025), supplied Lesson 1 screenshots pp. 202–218. Lesson 2 not supplied.

**Cautions**: The supplied OM-A and OM-B reference material differs in 180-minute radius (1,200/1,230 NM). The supplied MAB B737 operational approval is **120 minutes**. These discrepancies must not be resolved by guessing. Actual operations require current controlled manuals, specific aircraft approval and MEL, flight-plan fuel calculations, current weather/NOTAMs and published QRH procedures. No aircraft manual PDF is redistributed in this project, but the course contains derived material; check internal company policy before making the repository public.

Version 2.0 preserves the local progress key and original quiz IDs. Historical sample OFP and NOTAM figures are examples only; unresolved data differences are flagged. No original manual images, diagrams, PDFs or personal identifiers are published.
