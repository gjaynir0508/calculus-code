---
title: "GDSC Techno Rave — Digital Odyssey"
summary: "Digital treasure-hunt platform built and administered for GDSC CBIT's Sudhee 2024, featuring multi-clue passcode verification, Vercel Postgres persistence, and live session controls via Vercel Edge Config."
category: "Interactive"
year: "2024"
stack: ["Next.js", "TypeScript", "Vercel Postgres", "Vercel Edge Config"]
featured: true
order: 3
repoUrl: "https://github.com/gjaynir0508/gdsc-technorave"
liveUrl: "https://gdsc-technorave.vercel.app"
impact: "Live event platform at CBIT Sudhee 2024"
---

## Overview

Developed and administered the web platform for **Digital Odyssey**, the opening round of **Technorave** conducted by **GDSC CBIT** during **Sudhee 2024**. Participants solve a sequence of three clues to assemble a final passcode and advance.

## Key Capabilities

- **Live Event Control (Vercel Edge Config):** Dynamically controlled waiting screens, launch timing (`nextTime`), session selection, passkeys, new sign-ups (`allowNew`), and relogin rules (`allowRelogin`) without redeploying.
- **Persistent Game State (Vercel Postgres):** Stored curated clue sets and participant progress, complete with admin seeding helpers (`src/lib/manageDB.ts` and `/admin/manual/pushQuestions`).
- **Player Experience:** Retained partial passcode entries across clue navigation via the browser `cookieStore` API so players could move back and forth seamlessly between clues.
