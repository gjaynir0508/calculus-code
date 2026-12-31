---
title: "Pendulum (Python) — PR #902"
summary: "Merged open-source contribution adding Hindi (hi) localization support to Python's pendulum datetime library, including relative-time phrases, formats, and unit tests."
category: "Open Source"
year: "2025"
stack: ["Python", "Localization", "Unit Testing", "Open Source"]
featured: false
order: 4
impact: "Merged upstream Jun 2025"
repoUrl: "https://github.com/python-pendulum/pendulum/pull/902"
---

## Overview

Authored and merged **`feat: add Hindi (hi) localization support`** (`PR #902`, merged **June 22, 2025**) in **`python-pendulum/pendulum`**, bringing native Hindi date and time formatting to the library.

## What Was Added

- Full translations for relative time phrases (`ago`, `in`, `before`, `after`).
- Full and abbreviated month and day names, plus localized date/time format patterns (`L`, `LL`, etc.) aligned with existing Pendulum locales.
- Intentionally omitted ordinal indicators (`Do`, `Qo`) since standard Hindi date expressions do not use ordinals like English `1st`/`2nd`.
- Added unit tests covering `diff_for_humans()` and core formatting scenarios.
