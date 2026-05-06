# TPC Thailand Community Townhall

A single-page interactive Q&A app for the TPC Thailand Community Townhall session with the Chairman. Built as a **zero-dependency HTML file** — no build tools, no server required.

**Live site:** https://tpcth-townhall.vercel.app
**GitHub:** https://github.com/TPCDigital365/TPCTH_Townhall

---

## How It Works (Overview)

```
Employee (phone/browser)
    │
    │  types question
    ▼
[Employee View]  ──────────────▶  Supabase Database (tpc_townhall_questions)
                                        │
                              [Admin Panel] ← moderator approves/rejects
                                        │
                              [Display Screen] ← live wall shown on big screen
                                        │
                              [Random Picker] ← picks a question + AI analysis
```

All 4 views share the **same database** and **same URL** — just different `#hash` routes.

---

## The 4 Views

### 1. Home (`#home` or no hash)
The landing page. Shows 4 navigation buttons and the employee link to share.

### 2. Employee View (`#employee`)
- Dark-themed form for employees to type and submit a question
- Submitted questions go to Supabase with `status: "pending"`
- Shows a thank-you animation on success
- Accessible via QR code or shared link: `[url]#employee`

### 3. Admin Panel (`#admin`) — PIN protected
- PIN: `2024`
- Shows 3 tabs: **Pending / Approved / Rejected**
- Admin can **Approve** or **Reject** pending questions
- Approved questions appear on the Display Screen
- Auto-refreshes every 2.5 seconds

### 4. Display Screen (`#display`)
- Full-screen dark wall of all **approved** questions
- Cards animate in with a fade-up effect
- Live blinking dot indicator
- Auto-refreshes every 2.5 seconds — designed to run on a projector/TV

### 5. Random Picker (`#picker`) — PIN protected
- PIN: `2024`
- Randomly picks one approved question with a slot-machine spin animation
- After picking, calls the **Claude AI API** to analyze the question in Thai:
  - Key summary
  - What the employee wants to know
  - Suggested talking points for the Chairman

---

## App Structure (inside the HTML file)

```
TPC Thailand Community Townhall.html
│
├── <head>
│   ├── React 18 (CDN)
│   ├── ReactDOM 18 (CDN)
│   ├── Babel Standalone (transpiles JSX in browser)
│   ├── Tabler Icons (icon font via CDN)
│   └── <style> — all CSS (animations, base styles)
│
└── <script type="text/babel">
    │
    ├── CONSTANTS
    │   ├── BRAND = "#03A59F"        ← brand color (teal)
    │   ├── PIN = "2024"             ← admin/picker PIN
    │   ├── SB_URL                   ← Supabase project URL
    │   ├── SB_KEY                   ← Supabase anon key
    │   └── TABLE = "tpc_townhall_questions"
    │
    ├── API FUNCTIONS
    │   ├── fetchQs()    ← GET all questions, ordered by id
    │   ├── insertQ()    ← POST new question with status "pending"
    │   └── updateQ()    ← PATCH question status by id
    │
    ├── UTILITIES
    │   ├── renderMd()   ← renders **bold** markdown inline
    │   └── getRoute()   ← reads URL hash to determine active view
    │
    ├── COMPONENTS
    │   ├── NavBack       ← "← Home" back button
    │   ├── PinGate       ← PIN entry lock screen
    │   ├── HomeView      ← landing page with 4 nav buttons
    │   ├── EmployeeView  ← dark form to submit questions
    │   ├── AdminView     ← moderation panel (PIN protected)
    │   ├── DisplayView   ← live wall of approved questions
    │   └── PickerView    ← random picker + AI analysis (PIN protected)
    │
    └── App (root component)
        ├── State: route, questions
        ├── Polls DB every 2.5s (admin/display/picker only)
        ├── Syncs route to URL hash
        └── Routes to correct view component
```

---

## Database (Supabase)

**Table:** `tpc_townhall_questions`

| Column | Type | Description |
|--------|------|-------------|
| `id` | integer | Auto-increment primary key |
| `text` | text | The question content |
| `status` | text | `"pending"` / `"approved"` / `"rejected"` |

**Project:** https://fvqrfficxecxpngrqxru.supabase.co
**Access:** Uses the public `anon` key (read/write allowed via RLS policy)

---

## AI Integration

The **Random Picker** calls the Claude API directly from the browser:

- **Model:** `claude-sonnet-4-20250514`
- **Language:** Thai (ภาษาไทย)
- **Prompt:** Analyzes the picked question in 3 sections:
  1. Key summary
  2. What the employee wants to know
  3. Suggested Chairman talking points

> ⚠️ **Important:** The Claude API key must be set in the browser or the call will be blocked by CORS/auth. Currently the call is made directly — for production, move this to a backend proxy.

---

## Technologies Used

| Layer | Technology | Notes |
|-------|-----------|-------|
| UI Framework | React 18 | Loaded via CDN, no npm |
| JSX Transpiler | Babel Standalone | Runs in browser |
| Icons | Tabler Icons | Icon font via CDN |
| Database | Supabase (PostgreSQL) | REST API, real-time polling |
| AI | Claude API (Anthropic) | Question analysis in Thai |
| Hosting | Vercel | Auto-deploys static HTML |
| Source Control | GitHub | TPCDigital365/TPCTH_Townhall |

---

## How to Make Changes

### Edit the file
Open `TPC Thailand Community Townhall.html` in VS Code. The file has 3 zones:

1. **Lines 11–27** → CSS styles and animations
2. **Lines 32–38** → Constants (PIN, colors, DB config)
3. **Lines 40–387** → All React components and logic

### Preview locally
Double-click the file — it opens directly in your browser. No server needed.

### Common changes

| What to change | Where |
|---------------|-------|
| Brand color | Line 33 — `const BRAND="#03A59F"` |
| Admin/Picker PIN | Line 34 — `const PIN="2024"` |
| App title | Line 107 — `<h1>Townhall Q&A</h1>` |
| AI prompt language | Line 282 — edit the prompt string |
| Refresh interval | Line 365 — `setInterval(refresh, 2500)` |

---

## Deploy Changes

```bash
# 1. Save your edits to the HTML file

# 2. Push to GitHub
cd "C:\AI TPC Projects\th_townhall"
git add "TPC Thailand Community Townhall.html"
git commit -m "describe your change"
git push

# 3. Deploy to Vercel
npx vercel --prod
```

---

## First-Time Setup (New Contributors)

### Prerequisites
- [Node.js](https://nodejs.org) v18+
- [Git](https://git-scm.com)
- GitHub account with access to [TPCDigital365](https://github.com/TPCDigital365)

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/TPCDigital365/TPCTH_Townhall.git
cd TPCTH_Townhall

# 2. Install Vercel CLI
npm i -g vercel

# 3. Login to Vercel (use tpc.digital365@gmail.com)
npx vercel login

# 4. Link to existing Vercel project
npx vercel link
# → select: photchamans-projects / tpcth-townhall

# 5. Open the file and start editing
# TPC Thailand Community Townhall.html
```

---

## Access Summary

| View | URL | PIN Required |
|------|-----|-------------|
| Home | `[url]` | No |
| Employee Submit | `[url]#employee` | No |
| Admin Panel | `[url]#admin` | Yes — `2024` |
| Display Screen | `[url]#display` | No |
| Random Picker | `[url]#picker` | Yes — `2024` |

---

## Contact

For access to GitHub org or Vercel project: `tpc.digital365@gmail.com`
