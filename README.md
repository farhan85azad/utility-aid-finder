# Utility Aid Finder

A free web app that helps people find financial assistance programs to pay their utility bills (electric, gas, water, and phone/internet).

## Features

- **50-state coverage** — federal programs plus state-specific programs for all 50 states + DC
- **Income eligibility checking** — uses 2025 Federal Poverty Level data to tell users if they likely qualify
- **Plain-language explanations** — every program described in simple, friendly language
- **Winter disconnection protections** — shows whether your state bans winter shutoffs
- **Zero external APIs** — no Google Maps, no API keys, no billing accounts required
- **Built-in city autocomplete** — 500+ US cities with instant local search

## Tech Stack

- **Frontend:** React 18 (single-page app)
- **Backend:** Node.js + Express API
- **Database:** 50-state program data in JSON (no database server needed)
- **Hosting:** Netlify (frontend) + Render (API) — both free tier

## Quick Start (Local Development)

```bash
# 1. Install all dependencies
npm run install-all

# 2. Start both frontend and API
npm run dev

# 3. Open http://localhost:3000
```

## Deployment

See the included Setup Guide (Word document) for step-by-step deployment instructions. Total cost: $0.

## Project Structure

```
utility-aid-finder/
├── client/                  # React frontend
│   ├── src/App.jsx         # Main app (all components in one file)
│   └── public/             # Static files + Netlify _redirects
├── server/                  # Express API
│   ├── server.js           # Server entry point
│   ├── routes/programs.js  # Search API with FPL eligibility engine
│   └── data/programs.json  # 50-state program database
└── package.json            # Root scripts (dev, build, deploy)
```

## Updating Program Data

The program database (`server/data/programs.json`) should be updated annually. Key times to check:
- **October** — LIHEAP season opens, new funding amounts
- **November** — Updated Federal Poverty Level guidelines
- **May** — End of heating season, program changes

## License

Built with care to help families stay connected.
