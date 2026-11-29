# Note Management Application

> **Course:** 503073 – Web Programming & Applications (Semester I/2026–2027)  
> **Institution:** Ton Duc Thang University (TDTU)

---

## Team Members & Task Allocation

| No. | Full Name | Student ID | Role | Assigned Modules & Scope |
| :---: | :--- | :---: | :--- | :--- |
| 1 | `Trịnh Đức Long` | `524K0021` | Team Leader | Infrastructure, Authentication, Account Management, UI Shell, Docker/Deployment & Responsive Design (Criteria 1–8, 29, 30, 32) |
| 2 | `Trần Hoàng Anh` | `524K0015` | Developer | Core Note Management, Unified Add/Edit Interface, Auto-save, Media Attachments, Labels, Live Search (Criteria 9–22) |
| 3 | `Huỳnh Ngọc Trâm` | `524K0030` | Developer | Note Password Protection, Real-time Collaboration (WebSocket + OT), AI Summary & RAG Q&A, PWA & Offline Sync (Criteria 23–28, 31) |

---

## Tech Stack
* **Frontend:** React 18 (Vite), Bootstrap 5 & Bootstrap Icons, `react-router-dom`, `axios`, native WebSocket (`/ws`), IndexedDB & Service Worker (`public/sw.js`).
* **Backend:** Node.js, Express 5, `mysql2`, `ws` (WebSocket real-time collaboration), `bcryptjs`, `jsonwebtoken`, `multer`, `nodemailer`.
* **Database:** MySQL 8.0.
* **AI Integration:** Google Gemini API (`gemini-flash-lite-latest` & `gemini-embedding-001` for Note Summarization & Semantic RAG Q&A with citations).
* **Containerization:** Docker & Docker Compose (MySQL 8.0, Node.js 20, Nginx reverse proxy).

---

## Project Directory Structure

```text
note-management-app/
├── docker-compose.yml              # Multi-container setup (MySQL, Backend, Frontend/Nginx)
├── database/
│   ├── schema.sql                  # Core 7-table MySQL schema
│   ├── migrations/
│   │   └── 001_member2_notes.sql   # Versioning & indexing migration for auto-save
│   └── seed.sql                    # Sample accounts, labels, and notes
├── backend/
│   ├── Dockerfile
│   ├── .env.example
│   ├── uploads/                    # User avatars and note attachments
│   └── src/
│       ├── app.js                  # Express server & WebSocket entry point
│       ├── config/                 # MySQL pool, nodemailer, and multer configs
│       ├── middlewares/            # JWT authentication middleware
│       └── modules/
│           ├── auth/               # [Member 1] Register, login, verify, reset pass, profile, preferences
│           ├── notes/              # [Member 2] CRUD, auto-save, pinning, search, attachments
│           ├── labels/             # [Member 2] Label CRUD & note tagging
│           └── advanced/           # [Member 3] Password lock, sharing, AI summary/RAG, WebSocket OT
└── frontend/
    ├── Dockerfile
    ├── nginx.conf                  # Serves React build & proxies /api, /uploads, /ws
    ├── vite.config.js              # Dev proxy for relative URLs (/api, /uploads, /ws)
    ├── public/                     # Web manifest, service worker (sw.js), and PWA icons
    └── src/
        ├── App.jsx                 # Routes & ProtectedRoute guard
        ├── main.jsx                # Entry point & offline initialization
        ├── services/api.js         # Axios client using relative URL ('/api')
        ├── components/             # MainLayout, Navbar, Sidebar
        ├── offline/                # IndexedDB cache, sync queue, OfflineBanner
        └── features/
            ├── auth/               # [Member 1] Login, Register, ForgotPassword, VerifyEmail, Profile, Preferences
            ├── notes/              # [Member 2] Grid/List views, NoteEditor, LabelManager, AttachmentPanel
            └── advanced/           # [Member 3] Lock dialogs, ShareModal, SharedWithMe, CollabTextarea, AI panels
```

---

## Getting Started

### Option 1: Run with Docker Compose (Recommended)
1. Make sure **Docker Desktop** is running.
2. From the project root, run:
   ```bash
   docker compose up --build
   ```
3. Open your browser at **`http://localhost:8080`**.  
   *(MySQL automatically initializes `schema.sql`, `001_member2_notes.sql`, and `seed.sql` on first boot).*

---

### Option 2: Run Locally (XAMPP MySQL + Node.js)

#### Prerequisites
* Node.js (v18+ recommended)
* MySQL Server (v8.0+ / XAMPP)

#### 1. Setup Database
Start MySQL, then execute the SQL files in order:
1. `database/schema.sql`
2. `database/migrations/001_member2_notes.sql`
3. `database/seed.sql`

#### 2. Setup & Run Backend
```bash
cd backend
npm install
cp .env.example .env
```
Update `backend/.env` with your MySQL credentials, a strong `JWT_SECRET` (32+ characters), and optionally `LLM_API_KEY` (Google AI Studio) & `EMAIL_USER`/`EMAIL_PASS` (Gmail App Password).
```bash
npm run dev
```
*(Backend runs on port `5000`)*

#### 3. Setup & Run Frontend
```bash
cd frontend
npm install
npm run dev
```
*(Frontend runs on **`http://localhost:3000`**)*

---

## Sample Test Accounts
* **Verified User 1:** `student1@tdtu.edu.vn` / `Password123@`
* **Verified User 2:** `student2@tdtu.edu.vn` / `Password123@`
* **Unverified User:** `unverified@tdtu.edu.vn` / `Password123@`
* **Locked Note Password (Note #3):** `Password123@`
