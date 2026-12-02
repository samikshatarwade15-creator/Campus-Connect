# CampusConnect

React frontend for the CampusConnect FastAPI backend. The interface follows the supplied CampusConnect UI design and supports event search, category filters, event details, registration, and the student's registrations.

## Start the backend

From `backend/`, install the packages in `requirements.txt`, configure `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `backend/.env`, then run:

```powershell
python -m uvicorn app.main:app --reload
```

The API is expected at `http://localhost:8000`.

## Start the frontend

Install Node.js (which includes npm), then from the project root:

```powershell
npm install
npm run dev
```

If the backend runs at another URL, copy `.env.example` to `.env` and set `VITE_API_URL`. The frontend uses the backend's seeded student ID for the workshop flow; replace `DEMO_USER_ID` in `src/api.js` when real sign-in is added.
