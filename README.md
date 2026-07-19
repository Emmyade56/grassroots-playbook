# Grassroots Playbook ⚽

**A tactical board web application for grassroots football coaches.**

Built as a submission for **INS205** — a tool to plan, visualize, and export match tactics without needing a whiteboard and a phone camera.

## ✨ Features

- **Dashboard** — welcome header, recent boards, recent exports at a glance
- **My Boards** — grid view of all saved boards
- **Tactical Board** — the core screen:
  - Formation selector (starts on 4-3-3, extensible to others)
  - Drag-and-drop player positioning
  - Click-to-draw movement arrows
  - Undo / redo history
  - Per-board coach notes
  - Save
- **Export** — renders the board as a clean printable layout and exports it to **PNG** and **PDF** (via html2canvas + jsPDF)
- **Persistence** — boards and export history are saved in the browser's `localStorage`; no backend required for this MVP, and two sample boards are seeded on first load

## 🧱 Tech Stack

- [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [lucide-react](https://lucide.dev/) for icons
- [html2canvas](https://html2canvas.hertzen.com/) + [jsPDF](https://github.com/parallax/jsPDF) for export

## 🚀 Quick Start (local dev)

### Prerequisites
- Node.js (v18+)
- npm

### Installation

```bash
git clone <your-github-repo-url>
cd grassroots-playbook

npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

## 🐳 Docker

The app is a static single-page build served behind a lightweight web server, so the container is just Node (build stage) → nginx (serve stage).

### Pull and run the published image

```bash
docker pull <your-dockerhub-username>/grassroots-playbook:latest
docker run -p 8080:80 <your-dockerhub-username>/grassroots-playbook:latest
```

Then open `http://localhost:8080`.

### Build it yourself

```bash
docker build -t grassroots-playbook .
docker run -p 8080:80 grassroots-playbook
```

### Publish your own image

```bash
docker tag grassroots-playbook <your-dockerhub-username>/grassroots-playbook:latest
docker login
docker push <your-dockerhub-username>/grassroots-playbook:latest
```

## 📌 Known limitations (MVP scope)

- No backend — everything lives in browser `localStorage`, so boards don't sync across devices and clearing browser data clears your boards.
- No user accounts / auth.
- Formation list is fixed at build time (not user-configurable yet).

## 🗺️ Next Steps (Phase 2 — not in this build)

- Match Brief generator
- Player Cards
- Set Piece Builder
- Animated tactics playback
- Backend + accounts (so boards persist beyond one browser)

These have early mockups but are intentionally out of scope for the current submission.

## 📄 License

MIT — see [LICENSE](./LICENSE).
