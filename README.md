# 🧠 Knowledge Base App

A React + Bootstrap front-end application replicating the Figma design provided in the Front-end Developer Assignment.

---

## 🖥️ Screens Implemented

| Screen | Description |
|--------|-------------|
| **Screen 1** | Knowledge Base home — sidebar, topbar, card grid, pagination |
| **Screen 2** | "Create New" slide-in modal — form with name, description, vector store & LLM model |

---

## 🎨 Design Tokens

| Token | Value |
|-------|-------|
| Primary Color | `#4F46E5` |
| Secondary Color | `#1E1B4B` |
| Font | Inter / system-ui |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v16+ 
- npm v8+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/knowledge-base-app.git
cd knowledge-base-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The app will open at **http://localhost:3000**

### Build for Production

```bash
npm run build
```

Output will be in the `/build` folder — ready to deploy.

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── TopBar.jsx                  # Top navigation bar
│   │   └── Sidebar.jsx                 # Left sidebar with nav groups
│   ├── knowledgebase/
│   │   ├── KnowledgeBaseCard.jsx       # Individual KB card
│   │   └── KnowledgeBaseGrid.jsx       # 3-column responsive grid
│   ├── ui/
│   │   └── Pagination.jsx              # Pagination footer controls
│   └── modals/
│       └── CreateKnowledgeBaseModal.jsx # Slide-in drawer modal
├── pages/
│   └── KnowledgeBasePage.jsx           # Main page — state management
├── hooks/
│   └── useModal.js                     # Reusable modal open/close hook
├── utils/
│   └── helpers.js                      # formatDate, truncate utilities
├── data/
│   └── mockData.js                     # All static/mock data
├── styles/
│   └── global.css                      # Global CSS with theme variables
├── App.jsx                             # Root component, layout shell
└── index.js                            # React entry point
```

---

## ⚙️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI framework (functional components + hooks) |
| Bootstrap 5.3 | Responsive grid & utility classes |
| Bootstrap Icons | Icon set for sidebar, buttons, etc. |
| Custom CSS | Theme variables, card styles, modal, sidebar |

---

## ✅ Features

- **Pixel-accurate UI** matching the Figma design
- **"Create New" button** opens a slide-in panel from the right
- **Live card creation** — filling the form adds a new card to the grid instantly
- **Search** — filters cards by title or description in real time
- **Pagination** — rows per page selector + first/prev/next/last controls
- **Empty state** — shown when no cards match the search
- **Responsive** — 3 columns → 2 columns → 1 column on smaller screens
- **Accessible** — aria labels on buttons, inputs, and modal

---

## 🧩 Component Responsibilities

### `TopBar.jsx`
Renders the dark navigation header. Contains brand logo, workspace selector, global search input, notification bell, and user avatar.

### `Sidebar.jsx`
Renders the left navigation with three grouped sections: MY PROJECTS, ORCHESTRATOR, and ADMIN. Accepts an `activeItem` prop to highlight the current page.

### `KnowledgeBaseCard.jsx`
Displays a single knowledge base entry — title, description text, and a "Created On" date. Includes a three-dot menu button (static).

### `KnowledgeBaseGrid.jsx`
Renders a CSS grid of `KnowledgeBaseCard` components. Shows an empty state illustration when there are no cards.

### `Pagination.jsx`
Footer bar showing total rows, a rows-per-page selector, and page navigation buttons (first, prev, next, last).

### `CreateKnowledgeBaseModal.jsx`
A slide-in drawer from the right side of the screen. Contains a controlled form with four fields. Calls `onCreate` callback with form data on submit.

### `KnowledgeBasePage.jsx`
The main page component. Owns all state: card list, search query, current page, rows per page, and modal open/close. Wires all child components together.

### `useModal.js`
Custom hook returning `{ isOpen, openModal, closeModal, toggleModal }` for any modal in the app.

---

## 📸 Screenshots

| Screen 1 — Home | Screen 2 — Create Modal |
|:---:|:---:|
| ![Home](screenshots/screen1.png) | ![Modal](screenshots/screen2.png) |

> Add your own screenshots to a `/screenshots` folder after running the app.

---

## 📝 Notes

- All sidebar navigation items except **Knowledge Base** are static (non-clickable) as per the assignment requirements.
- The three-dot card menu button is present but non-functional (static), as the assignment only requires "Create New" to be interactive.
- Mock data is centralized in `src/data/mockData.js` for easy replacement with real API calls.
