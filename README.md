# School Management System

A complete school administration system for students, teachers, classes, daily attendance, fee collection and exam results.

Built with **React + Vite + Tailwind CSS** (frontend), **Python FastAPI** (backend
REST API) and a local **SQLite** database that is created and seeded with realistic
sample data automatically on first run. No external database setup is needed.

## Default login

| Username | Password |
| --- | --- |
| `admin` | `admin123` |

The admin account is seeded on first run. **Change the password / secret before
using this in production** (see Configuration below).

## Features

- Students: admission records with roll number, class, section, guardian and contact details
- Teachers and classes management with subject, qualification, salary and room allocation
- Mark Attendance workflow: pick a date and class, mark Present / Absent / Leave for the whole class and save in one click
- Fees: monthly fee records with automatic Paid / Partial / Unpaid status and one-click Mark Paid
- Results: enter exam marks per subject; the grade (A+ to F) is calculated automatically by the backend
- **Login with JWT authentication** - every API route except `/api/health` and
  `/api/auth/login` requires a Bearer token; passwords are hashed with
  PBKDF2-HMAC and a per-user salt
- **Validation and clear errors** - Pydantic models on all create/update inputs
  (required fields, email/phone formats, non-negative amounts, sensible ranges),
  duplicate checks (409), foreign-key checks (400) and not-found errors (404)
- **Search, sorting and pagination** on the students list
  (`page`, `page_size`, `search`, `sort_by`, `sort_dir`), with Previous/Next
  controls in the UI; all list endpoints return `{items, total, page, page_size}`
- **CSV export** of students from the UI (Export CSV button) or
  `GET /api/students/export.csv`
- Dashboard with live statistics computed from the database (record counts,
  money totals, a bar chart and recent records)
- Loading and empty states, confirm-before-delete, toast success/error
  messages and inline form validation
- Friendly indigo/violet interface with top navigation, rounded cards and a classes dashboard
- Automated backend tests (pytest + FastAPI TestClient)

## Quick start (Windows)

Double-click **`START_SCHOOL_MANAGEMENT_SYSTEM.bat`** in this folder. It checks Python and Node.js,
creates the backend virtual environment, installs all libraries (including
PyJWT), starts both servers and opens the app at <http://127.0.0.1:5173>.
Then log in with `admin` / `admin123`.

Requirements: Python 3.10+ and Node.js 18+.

## Manual setup

Backend (terminal 1):

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate   |   macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --host 127.0.0.1 --port 8000
```

Frontend (terminal 2):

```bash
cd frontend
npm install
npm run dev
```

Then open <http://127.0.0.1:5173> and log in. The Vite dev server proxies
`/api` requests to the backend on port 8000.

## Configuration

Copy `.env.example` to `.env` in the project root and adjust as needed. The
backend reads it on startup; real environment variables take precedence.

| Variable | Default | Purpose |
| --- | --- | --- |
| `JWT_SECRET` | dev default | Secret used to sign login tokens - **change in production** |
| `JWT_EXPIRE_MINUTES` | `480` | Login token lifetime in minutes |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | `admin` / `admin123` | Admin account seeded on first run only |
| `APP_DB_PATH` | `backend/app.db` | SQLite database file path |
| `CORS_ORIGINS` | `*` | Comma-separated origins allowed to call the API |

## Tests

```bash
cd backend
pip install -r requirements-dev.txt
python -m pytest tests -q
```

Tests use a temporary database, so the real seed database is not touched.
They cover health, login (ok / wrong password), protected routes (401 without
a token, 200 with one), create + search + pagination + sorting, validation
errors, duplicate and foreign-key rejection, and CSV export.

## API

All endpoints except `/api/health` and `/api/auth/login` require the header
`Authorization: Bearer <token>` (returned by login). List endpoints accept
`page`, `page_size` (max 100), `search`, `sort_by` and `sort_dir` (`asc`/`desc`)
and return `{items, total, page, page_size}`.

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Health check (public) |
| POST | `/api/auth/login` | Log in with `{username, password}`, returns a JWT |
| GET | `/api/auth/me` | Current logged-in user |
| GET | `/api/dashboard` | Dashboard counts, totals, chart and recent records |
| GET | `/api/students/export.csv` | Download students as CSV (supports `?search=`) |
| GET / POST | `/api/students` | Paginated list (`?page=&page_size=&search=&sort_by=&sort_dir=`) / create |
| PUT / DELETE | `/api/students/{id}` | Update / delete a record |
| GET / POST | `/api/teachers` | Paginated list (`?page=&page_size=&search=&sort_by=&sort_dir=`) / create |
| PUT / DELETE | `/api/teachers/{id}` | Update / delete a record |
| GET / POST | `/api/classes` | Paginated list (`?page=&page_size=&search=&sort_by=&sort_dir=`) / create |
| PUT / DELETE | `/api/classes/{id}` | Update / delete a record |
| GET / POST | `/api/attendance` | Paginated list (`?page=&page_size=&search=&sort_by=&sort_dir=`) / create |
| PUT / DELETE | `/api/attendance/{id}` | Update / delete a record |
| GET / POST | `/api/fees` | Paginated list (`?page=&page_size=&search=&sort_by=&sort_dir=`) / create |
| PUT / DELETE | `/api/fees/{id}` | Update / delete a record |
| GET / POST | `/api/results` | Paginated list (`?page=&page_size=&search=&sort_by=&sort_dir=`) / create |
| PUT / DELETE | `/api/results/{id}` | Update / delete a record |
| POST | `/api/attendance/mark` | Mark attendance for many students at once (`{date, records:[{student_id, status}]}`) |
| POST | `/api/fees/{id}/pay` | Mark a fee record fully paid |

Interactive API docs are available at <http://127.0.0.1:8000/docs> while the
backend is running.

## Project structure

```
school-management-system/
|-- START_SCHOOL_MANAGEMENT_SYSTEM.bat   Windows one-click launcher
|-- .env.example           Configuration template (JWT secret etc.)
|-- backend/
|   |-- main.py            FastAPI app: auth, validation, SQLite, REST API
|   |-- requirements.txt   fastapi, uvicorn, PyJWT
|   |-- requirements-dev.txt   + pytest, httpx for tests
|   `-- tests/test_api.py  API tests (temporary test database)
`-- frontend/
    |-- package.json
    |-- vite.config.js     dev server + /api proxy to port 8000
    `-- src/
        |-- App.jsx        login, top-nav app, CRUD pages, attendance workflow
        |-- main.jsx
        `-- index.css      Tailwind CSS
```

The SQLite file `backend/app.db` is created on first run and seeded with sample
records plus the default admin user. Delete it and restart the backend to reset
the demo data.
