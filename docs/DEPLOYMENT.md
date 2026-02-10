# Utility Aid Finder — Complete Setup & Deployment Guide

## 🏗️ Project Overview

**Utility Aid Finder** is a full-stack web app that helps people find financial assistance programs to pay their utility bills. Users enter their address, and the app shows them federal, state, and local programs they may qualify for — explained in simple, easy-to-understand language.

### Architecture
```
utility-aid-finder/
├── client/               ← React frontend (ADA compliant)
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.jsx       ← Main application component
│       └── index.js      ← Entry point
├── server/               ← Node.js/Express backend API
│   ├── data/
│   │   └── programs.json ← Financial aid program database
│   ├── routes/
│   │   └── programs.js   ← API endpoints
│   ├── server.js         ← Express server
│   └── .env              ← Environment variables
├── docs/
│   └── DEPLOYMENT.md     ← This file
└── package.json          ← Root project config
```

---

## 🚀 Step 1: Local Development Setup

### Prerequisites
- **Node.js 18+** — Download free at [nodejs.org](https://nodejs.org)
- **Git** — Download free at [git-scm.com](https://git-scm.com)
- A code editor like [VS Code](https://code.visualstudio.com) (free)

### Clone & Install
```bash
# Clone the repository (or download and unzip)
git clone https://github.com/YOUR_USERNAME/utility-aid-finder.git
cd utility-aid-finder

# Install all dependencies (root + server + client)
npm run install-all
```

### Run Locally
```bash
# Start both server (port 3001) and client (port 3000)
npm run dev
```

Open your browser to **http://localhost:3000** — the app is running!

---

## 🔑 Step 2: Google Maps API Key (Optional but Recommended)

The Google Maps Places API enables address autocomplete. Without it, the app falls back to a state dropdown.

### Get a Free Key
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (free)
3. Enable the **Places API** and **Maps JavaScript API**
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Restrict the key to your domains for security

### Add the Key
1. In `client/src/App.jsx`, replace `YOUR_GOOGLE_MAPS_API_KEY` with your key
2. In `server/.env`, set `GOOGLE_MAPS_API_KEY=your_key_here`

> **Cost Note:** Google gives $200/month free credits for Maps APIs, which covers ~28,000 autocomplete requests. For a small to medium app, this is typically free.

---

## 🌐 Step 3: Free Hosting Options

Here are **100% free** options to host your app:

### Option A: Render.com (Recommended — Easiest)

**Render** offers free web services with automatic deployments from GitHub.

#### Setup:
1. Push your code to GitHub
2. Go to [render.com](https://render.com) and sign up free
3. Click **New → Web Service**
4. Connect your GitHub repo
5. Configure:
   - **Name:** `utility-aid-finder`
   - **Region:** Choose closest to your users
   - **Branch:** `main`
   - **Root Directory:** `server`
   - **Build Command:** `cd ../client && npm install && npm run build && cd ../server && npm install`
   - **Start Command:** `node server.js`
   - **Environment:** Set `NODE_ENV=production`
6. Click **Create Web Service**

Render will build and deploy automatically. Your app will be at `https://utility-aid-finder.onrender.com`

> **Free tier:** 750 hours/month, auto-sleep after 15 min inactivity (first request wakes it up in ~30 seconds)

---

### Option B: Vercel (Frontend) + Render (API)

If you want the fastest frontend performance:

#### Frontend on Vercel:
1. Go to [vercel.com](https://vercel.com) and sign up free
2. Import your GitHub repo
3. Set **Root Directory** to `client`
4. Set **Build Command** to `npm run build`
5. Set **Output Directory** to `build`
6. Deploy — it's live!

#### Backend on Render:
1. Follow Render setup above but only deploy the `server` folder
2. In your client code, update `API_BASE` to point to your Render URL

> **Vercel free tier:** Unlimited static deployments, custom domains supported

---

### Option C: Railway.app

Railway offers a generous free tier with better uptime than Render.

1. Go to [railway.app](https://railway.app) and sign up
2. Click **New Project → Deploy from GitHub**
3. Select your repo
4. Railway auto-detects Node.js
5. Set environment variables:
   - `NODE_ENV=production`
   - `PORT=3001`
6. Deploy!

> **Free tier:** $5 credits/month (enough for a small app)

---

### Option D: Fly.io

Fly.io offers great performance with edge deployment.

```bash
# Install flyctl CLI
curl -L https://fly.io/install.sh | sh

# Login and launch
fly auth login
fly launch --name utility-aid-finder

# Deploy
fly deploy
```

> **Free tier:** 3 shared VMs, 160GB outbound transfer

---

### Option E: GitHub Pages (Static Only)

If you want to skip the backend entirely and use only the built-in sample data:

1. Build the client: `cd client && npm run build`
2. Install gh-pages: `npm install gh-pages --save-dev`
3. Add to `client/package.json`:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/utility-aid-finder",
   "scripts": {
     "deploy": "gh-pages -d build"
   }
   ```
4. Run: `npm run deploy`

> This deploys only the frontend with embedded sample data — no backend needed.

---

## 📊 Step 4: Database Expansion

The `server/data/programs.json` file is your database. To add more programs:

### Adding a New State
```json
"WY": {
  "stateName": "Wyoming",
  "disconnectionProtection": {
    "hasWinterMoratorium": false,
    "details": "Details about WY disconnection rules",
    "simpleExplanation": "Simple explanation"
  },
  "programs": [
    {
      "id": "wy-liheap",
      "name": "Wyoming LIHEAP",
      "type": "energy",
      "description": "...",
      "simpleExplanation": "...",
      "eligibility": {
        "income": "...",
        "simpleIncome": "..."
      },
      "benefits": "...",
      "howToApply": "...",
      "phone": "...",
      "website": "...",
      "season": "..."
    }
  ]
}
```

### Program Types
- `energy` — Electric, gas, heating, cooling bill help
- `water` — Water and sewer bill help
- `energy_efficiency` — Home improvements to reduce bills
- `telecom` — Phone and internet discounts

### Keeping Data Fresh
Programs change yearly. Set a reminder to update:
- **LIHEAP** — Verify income guidelines each October
- **State programs** — Check state PUC/PSC websites annually
- **Disconnection rules** — Review before winter and summer seasons

---

## ♿ Step 5: ADA Compliance Checklist

This app was built with accessibility in mind:

- ✅ **Skip navigation link** — Keyboard users can skip to main content
- ✅ **Semantic HTML** — Proper headings, landmarks, form labels
- ✅ **ARIA attributes** — `aria-label`, `aria-expanded`, `aria-live`, `role`
- ✅ **Focus management** — Visible focus indicators on all interactive elements
- ✅ **Color contrast** — Meets WCAG 2.1 AA minimum (4.5:1 for text)
- ✅ **Screen reader friendly** — Status updates announced via `aria-live`
- ✅ **Keyboard navigation** — All features accessible via keyboard
- ✅ **Responsive design** — Works on mobile, tablet, desktop
- ✅ **Simple language** — Written at approximately 5th grade reading level

### Further Testing
- Test with [WAVE](https://wave.webaim.org) browser extension
- Test with screen readers (VoiceOver on Mac, NVDA on Windows)
- Test keyboard-only navigation (Tab, Enter, Escape)
- Run Lighthouse accessibility audit in Chrome DevTools

---

## 🔧 Step 6: Customization Tips

### Change the Look
Edit the `theme` object in `App.jsx`:
```javascript
const theme = {
  primary: "#1B6B4A",    // Main green
  accent: "#E8943A",     // Orange accents
  // ... change these to match your brand
};
```

### Add a Custom Domain
Most free hosts support custom domains:
- **Render:** Settings → Custom Domains → Add domain
- **Vercel:** Settings → Domains → Add
- **Namecheap/GoDaddy:** Purchase a `.org` domain (~$10/year)

### Add Analytics (Free)
Add [Plausible](https://plausible.io) or [Umami](https://umami.is) for privacy-friendly analytics.

---

## 📋 Quick Reference

| Task | Command |
|------|---------|
| Install everything | `npm run install-all` |
| Run locally | `npm run dev` |
| Build for production | `npm run build` |
| Start production server | `npm start` |

| Resource | URL |
|----------|-----|
| LIHEAP Clearinghouse | https://liheapch.acf.gov |
| USAGov Energy Help | https://www.usa.gov/help-with-energy-bills |
| Find Local CAA | https://communityactionpartnership.com |
| 211 Helpline | https://www.211.org |

---

## 💡 Future Enhancements

1. **Real database** — Move from JSON to PostgreSQL (free on Supabase or Neon)
2. **User accounts** — Save searches and get notifications when programs open
3. **Spanish language** — Add i18n support for multilingual users
4. **AI chatbot** — Use Claude API to answer questions about programs
5. **Eligibility calculator** — More precise income-to-program matching
6. **Email/SMS alerts** — Notify users when application seasons open
7. **Admin dashboard** — Web UI for updating program data without code changes
8. **PDF export** — Let users save/print their results list

---

Built with ❤️ to help families stay connected.
