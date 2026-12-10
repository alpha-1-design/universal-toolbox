# Universal Toolbox

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![PWA](https://img.shields.io/badge/PWA-Ready-blue.svg)](https://web.dev/progressive-web-apps/)
[![Live Demo](https://img.shields.io/badge/Live-Demo-emerald.svg)](https://universal-toolbox.vercel.app/)

**Universal Toolbox** is a searchable index of web tools. It keeps useful sites in one place so you do not have to dig through bookmarks. Save tools, group them into collections, and keep everything in your browser.

[Live demo](https://universal-toolbox.vercel.app/) · [Report a bug](https://github.com/alpha-1-design/universal-toolbox/issues) · [Contributing](./CONTRIBUTING.md)

</div>

---

## What it does

- 780+ tools across 60 categories
- Search by name, task or tag
- `Cmd/Ctrl + K` to search from anywhere
- Saved tools and collections stored locally
- Dark and light themes
- Installable as a PWA
- Inline previews where the site allows it

---

## Run it locally

```bash
git clone https://github.com/alpha-1-design/universal-toolbox.git
cd universal-toolbox/frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

The optional Express backend lives in `backend/`:

```bash
cd backend
npm install
node server.js
```

It runs on `http://localhost:3001`.

---

## Project layout

- `frontend/src/components` — navigation, cards, panels and shared UI
- `frontend/src/data` — tool and category data, plus release notes
- `frontend/src/context` — theme, bookmarks and collections state
- `frontend/src/pages` — home, browse, category, tool and information pages
- `backend/` — optional Express API

---

## Contributing

Tool suggestions, fixes and new categories are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

Distributed under the MIT license. Built by [Samuel Mensah](https://github.com/alpha-1-design) in Kumasi.
