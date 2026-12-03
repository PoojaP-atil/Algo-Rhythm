# ALGORHYTHM 2026 — Karmveer Bhaurao Patil College

This project is customised from the supplied cinematic horror-tech-fest starter project. It keeps its React + TypeScript + Vite + TanStack Router architecture, animated intro, atmospheric background, character-style event cards, individual event pages, schedule, gallery, brochures, contact and registration routes.

## Run locally

1. Install Node.js (LTS).
2. Extract this ZIP and open the project folder in VS Code.
3. In the terminal, run `npm install`.
4. Run `npm run dev` and open the local URL printed in the terminal.

## Main files to edit

- `src/config/fest.ts`: fest name, date, college details and coordinators.
- `src/config/events.ts`: all eight events, descriptions, team sizes, entry fees, prize values, rules and schedule placeholders.
- `src/routes/index.tsx`: homepage copy and layout.
- `src/styles.css`: visual theme and colors.

## Important before publishing

- Entry fees and prize pools are sample values. Confirm them with the college organisers.
- Replace contact placeholders in `src/config/fest.ts` and event coordinators.
- Event timings and venues are currently marked as to be announced / Karmveer Bhaurao Patil College. Add confirmed information.
- The registration flow is part of the starter project. Configure the server/database integration and test it before accepting real registrations. Do not assume a form submission is being delivered to organisers until that backend is configured.
- The original artwork assets are retained from the supplied reference project. Replace them if you want fully original event artwork.


## New horror effects and registration

- Event cards animate on press, and each event detail artwork uses a cinematic glitch/flicker reveal.
- Floating bats, ghosts, an eye effect, and timed spooky messages appear across the site.
- Each event now opens its own registration form with Cash at venue and Online / UPI choices.
- Registration records are currently saved in the visitor's browser localStorage only. They are not sent to organisers.
- Online / UPI is a front-end selection only. Add the college's verified UPI ID or payment link and connect a payment provider/backend before collecting real payments. Never use a personal or unverified account.
- The current art and effects are original horror-themed styling, not official character assets from any TV or film franchise.
