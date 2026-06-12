# FlowBoard 🗂️

A **Kanban Task Management App** built with React.js, featuring a modern dark glassmorphism UI.

![FlowBoard Preview](./preview.png)

## ✨ Features

- 📋 **4 Kanban Columns** — To Do, In Progress, In Review, Done
- 🖱️ **Drag & Drop** — Move tasks between columns smoothly
- ➕ **Add / Edit / Delete Tasks** — Full CRUD with modal UI
- 🏷️ **Tags & Priority Labels** — High / Medium / Low with color coding
- 💾 **Persistent Storage** — Tasks saved in localStorage (no backend needed)
- 📊 **Progress Tracker** — Visual progress bar in header
- 🌙 **Dark Glassmorphism UI** — Blur, transparency, and subtle glow effects
- 📱 **Responsive Design** — Works on desktop and mobile

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based UI |
| Tailwind CSS | Utility-first styling |
| @hello-pangea/dnd | Drag & Drop |
| Vite | Build tool & dev server |
| localStorage | Client-side persistence |
| lucide-react | Icon library |
| uuid | Unique task IDs |

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Nehakushwaha12/flowboard.git
cd flowboard

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### Build for Production
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
flowboard/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Column.jsx       # Kanban column with Droppable
│   │   ├── TaskCard.jsx     # Individual task card with Draggable
│   │   ├── TaskModal.jsx    # Add/Edit task modal
│   │   └── Header.jsx       # App header with stats
│   ├── App.jsx              # Main app, state & drag logic
│   ├── data.js              # Initial data & constants
│   ├── index.css            # Tailwind + glassmorphism styles
│   └── main.jsx             # React entry point
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## 🌐 Deploy on Vercel

1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repository
4. Click **Deploy** (Vercel auto-detects Vite)

## 📸 Screenshots

> Dark glassmorphism Kanban board with smooth drag & drop interactions.

## 👩‍💻 Developer

**Neha Kushwaha**  
BCA Final Year · Frontend Developer  
[GitHub](https://github.com/Nehakushwaha12) · [LinkedIn](https://linkedin.com/in/neha-kushwaha-78a694338)

---

⭐ If you found this useful, consider giving it a star!
