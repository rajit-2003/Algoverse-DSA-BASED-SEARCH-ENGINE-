<div align="center">

# 🔍 Algoverse

### Search 14K+ coding problems and *see* the algorithms behind them

[![Live demo](https://img.shields.io/badge/▶_Live_demo-rajit--2003.github.io%2Falgoverse-2DD4BF?style=for-the-badge)](https://rajit-2003.github.io/algoverse/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2563eb?style=for-the-badge)](LICENSE)

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Python](https://img.shields.io/badge/Python-scrapers-3776AB?style=flat-square&logo=python&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-serverless-000000?style=flat-square&logo=vercel&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-scheduled-2088FF?style=flat-square&logo=githubactions&logoColor=white)

<a href="https://rajit-2003.github.io/algoverse/"><img src="https://rajit-2003.github.io/media/algoverse-poster.jpg" alt="Algoverse screenshot" width="85%" /></a>

</div>

---

## ✨ What it does

Algoverse puts competitive-programming problems from three platforms behind **one search bar**, and pairs them with **animated explanations** of the algorithms you need to solve them.

| | Feature | Details |
|:--:|:--|:--|
| 🔎 | **Unified problem search** | **14,280 problems** indexed — 10,516 Codeforces · 3,617 LeetCode · 147 CodeChef — filter by platform, difficulty and tags |
| 🎞️ | **9 interactive visualisations** | Binary search, BFS, DFS, hash table, heap sort, KMP, linked list, merge sort, quick sort |
| 💻 | **Multi-language implementations** | Ready-to-read code for every algorithm, with complexity notes |
| 📊 | **Your solve stats** | Vercel serverless functions fetch your solved counts from Codeforces and LeetCode |
| 🔄 | **Always-fresh data** | GitHub Actions re-scrape Codeforces every 14 days and LeetCode monthly, then commit the new JSON |
| 🔐 | **Optional Google sign-in** | OAuth when configured; the app runs fully without it |

---

## 🏗️ Architecture

```mermaid
flowchart LR
  subgraph Data["Data pipeline (GitHub Actions)"]
    S1["Codeforces scraper"] --> J[("Static JSON<br/>14K+ problems")]
    S2["LeetCode scraper"] --> J
    S3["CodeChef scraper"] --> J
  end
  J --> UI["React + TypeScript SPA"]
  UI --> V["Algorithm visualisations"]
  UI --> API["Vercel serverless API"]
  API --> CF["Codeforces API"]
  API --> LC["LeetCode API"]
```

**Why static JSON?** Problem lists change slowly, so scraping on a schedule and shipping JSON with the build gives instant search with no database or server to run.

---

## 📁 Project structure

```
.
├── src/
│   ├── algorithms/        # 10 algorithm modules (content + implementations)
│   ├── components/
│   │   └── animations/    # 9 interactive visualisations
│   ├── pages/             # Search, Problemset, Algorithms, Platform, Settings…
│   ├── services/ hooks/ context/ utils/ types/
│   └── router.tsx
├── api/                   # Vercel serverless: codeforces-solved, leetcode-solved
├── backend/               # Python scrapers for Codeforces, LeetCode, CodeChef
├── public/data/           # Generated problem datasets (JSON)
└── .github/workflows/     # Scheduled dataset refresh
```

---

## 🚀 Run locally

```bash
git clone https://github.com/rajit-2003/Algoverse-DSA-BASED-SEARCH-ENGINE-.git
cd Algoverse-DSA-BASED-SEARCH-ENGINE-
npm install
npm run dev          # http://localhost:5173
```

**Optional environment variables** (`.env.local`):

| Variable | Purpose |
|:--|:--|
| `VITE_GOOGLE_CLIENT_ID` | Enables Google sign-in. Leave empty to run without auth |
| `VITE_BASE_URL` | Base path when hosting under a sub-path (e.g. `/algoverse/`) |

**Refresh the datasets manually:**

```bash
cd backend
python codeforces_scraper.py
python leetcode_scraper.py
python codechef_scraper.py
```

---

## 🗺️ Roadmap

- [ ] Semantic search — "find problems like this one" using embeddings
- [ ] Hints generated per problem
- [ ] More visualisations (segment tree, union-find, topological sort)

---

<div align="center">

Built by **[Rajit Purviya](https://rajit-2003.github.io)** · [Portfolio](https://rajit-2003.github.io) · [LinkedIn](https://www.linkedin.com/in/rajit-singh-purviya/)

⭐ If this helped you prepare, consider starring the repo!

</div>
