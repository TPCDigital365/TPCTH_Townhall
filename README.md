# TPC Thailand Community Townhall

A single-page React app for the TPC Thailand Community Townhall, built as a standalone HTML file (no build step required).

**Live site:** https://tpcth-townhall.vercel.app

---

## Project Structure

```
th_townhall/
└── TPC Thailand Community Townhall.html   # The entire app (HTML + React + CSS)
```

---

## How to Make Changes

### 1. Edit the file

Open `TPC Thailand Community Townhall.html` in any code editor (VS Code recommended).

The file contains three sections:
- **`<style>`** — All CSS styles
- **`<script type="text/babel">`** — All React components and logic
- **`<div id="root">`** — Mount point (do not change)

### 2. Preview locally

Just open the file in your browser — no server needed:
```
TPC Thailand Community Townhall.html → double-click → opens in browser
```

### 3. Push changes to GitHub

```bash
cd "C:\AI TPC Projects\th_townhall"
git add "TPC Thailand Community Townhall.html"
git commit -m "describe your change here"
git push
```

### 4. Deploy to Vercel

After pushing to GitHub, deploy with:
```bash
npx vercel --prod
```

Or it may auto-deploy if GitHub is connected to Vercel.

---

## First-Time Setup (for new contributors)

### Prerequisites
- [Node.js](https://nodejs.org) (v18+)
- [Git](https://git-scm.com)
- GitHub account with access to [TPCDigital365](https://github.com/TPCDigital365)

### Steps

1. **Clone the repo**
   ```bash
   git clone https://github.com/TPCDigital365/TPCTH_Townhall.git
   cd TPCTH_Townhall
   ```

2. **Install Vercel CLI** (for deployment)
   ```bash
   npm i -g vercel
   ```

3. **Login to Vercel**
   ```bash
   npx vercel login
   ```
   Sign in with `tpc.digital365@gmail.com`.

4. **Link project to Vercel**
   ```bash
   npx vercel link
   ```
   Select the existing project `tpcth-townhall`.

5. **Make your changes**, then deploy:
   ```bash
   git add "TPC Thailand Community Townhall.html"
   git commit -m "your change description"
   git push
   npx vercel --prod
   ```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| UI | React 18 (via CDN, no build step) |
| Styling | Inline CSS + Tabler Icons |
| Hosting | Vercel |
| Source control | GitHub |

---

## Contact

For access to the GitHub org or Vercel project, contact: `tpc.digital365@gmail.com`
