# Recruitment Pipeline – Full Stack

A full-stack recruitment pipeline application built for the ZeloraTech Software Engineer Intern technical challenge.

## Tech Stack

| Layer    | Tech                                |
|----------|-------------------------------------|
| Frontend | React 18, CSS Modules, @hello-pangea/dnd |
| Backend  | Node.js, Express 4, uuid            |
| Styling  | CSS Modules (no Tailwind)           |
| Storage  | In-memory (seed data included)      |

---

## Project Structure

```
recruitment-pipeline/
├── frontend/          # React app
│   ├── public/
│   └── src/
│       ├── components/   # Header, KanbanBoard, CandidateCard, Modals…
│       ├── data/         # Seed candidates + stage constants
│       ├── hooks/        # useCandidates (API + local fallback)
│       ├── services/     # api.js – fetch wrapper
│       └── styles/       # CSS Modules per component
└── backend/           # Express REST API
    └── src/
        ├── controllers/  # candidateController.js
        ├── data/         # In-memory store + seed data
        └── routes/       # candidates.js
```

---

## Setup Instructions

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### 1. Backend

```bash
cd backend
npm install
npm start
# API runs on http://localhost:5000
```

**Dev mode (auto-reload):**
```bash
npm run dev
```

### 2. Frontend

```bash
cd frontend
npm install
npm start
# App opens on http://localhost:3000
```

> The frontend automatically proxies `/api` requests to `http://localhost:5000`.
> If the backend is not running, the frontend falls back to **local seed data** and still works fully.

---

## API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint                       | Description                     |
|--------|--------------------------------|---------------------------------|
| GET    | `/candidates`                  | List all candidates              |
| GET    | `/candidates?stage=Screening`  | Filter by stage                  |
| GET    | `/candidates?isReferred=true`  | Filter by referral               |
| GET    | `/candidates?sortBy=overallScore&order=desc` | Sort |
| GET    | `/candidates?page=1&limit=5`   | Paginate                         |
| GET    | `/candidates/:id`              | Get single candidate             |
| POST   | `/candidates`                  | Create candidate                 |
| PUT    | `/candidates/:id`              | Update candidate (full)          |
| PATCH  | `/candidates/:id/stage`        | Move candidate to new stage      |
| DELETE | `/candidates/:id`              | Delete candidate                 |
| GET    | `/stages`                      | Stage summary with counts        |
| GET    | `/health`                      | Health check                     |

### Example – Create Candidate

```json
POST /api/candidates
{
  "name": "Jane Smith",
  "stage": "Applying Period",
  "applicationDate": "2026-04-19",
  "overallScore": 4,
  "isReferred": true,
  "hasAssessment": false
}
```

### Stages (valid values)
- `Applying Period`
- `Screening`
- `Interview`
- `Test`

---

## Features

### Frontend
- ✅ Kanban board with 4 pipeline stages
- ✅ Drag-and-drop cards between columns (`@hello-pangea/dnd`)
- ✅ View candidate details modal
- ✅ Edit stage & score in modal
- ✅ Add new candidate form with validation
- ✅ Delete candidate with confirmation
- ✅ Search by name (client-side)
- ✅ Toggle referred-only filter
- ✅ API connection status indicator
- ✅ Graceful fallback to local seed data when API offline
- ✅ Responsive layout with horizontal scroll on small screens
- ✅ Context menu per card (right-click / ··· button)
- ✅ CSS Modules only (no Tailwind)

### Backend
- ✅ Full CRUD for candidates
- ✅ Filter by stage and referral status
- ✅ Sorting by any field
- ✅ Pagination
- ✅ PATCH `/stage` endpoint for drag-and-drop updates
- ✅ Input validation with clear error messages
- ✅ CORS enabled
- ✅ In-memory store (no database setup required)

---

## Assumptions & Decisions

1. **In-memory storage** – The spec allowed memory/JSON/SQLite. In-memory was chosen to keep setup to zero dependencies. Data resets on server restart.

2. **`@hello-pangea/dnd`** – The maintained fork of `react-beautiful-dnd`. Chosen over alternatives for its polished drag UX and active maintenance.

3. **CSS Modules** – Each component has its own `.module.css` file. No global class conflicts, no Tailwind.

4. **Offline fallback** – If the Express server isn't running, the React app initialises from seed data stored in `src/data/candidates.js`. All UI interactions still work (state-only, no persistence).

5. **Dark theme** – The original Tiimi UI uses a light theme. A premium dark theme was implemented to demonstrate design skill while preserving the layout structure.

6. **Avatar images** – The original design shows real photos. Coloured initials are used instead to avoid third-party image dependencies.

---

## Running Frontend & Backend Separately

They are **independent** – start them in two terminals:

```
Terminal 1:  cd backend  && npm install && npm start
Terminal 2:  cd frontend && npm install && npm start
```

Both can also run without the other.