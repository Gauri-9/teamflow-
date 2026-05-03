# Team Task Manager (MERN)

A production-ready Team Task Manager with Projects, Tasks, Teams, RBAC (Admin/Member), JWT auth, and a modern dashboard.

## Tech Stack
- **Frontend:** React (Vite) + Tailwind CSS + React Router + Axios
- **Backend:** Node.js + Express + JWT + Bcrypt
- **Database:** MongoDB (Mongoose)
- **Deployment:** Railway (backend), Vercel/Netlify (frontend)

## Folder Structure
```
team-task-manager/
├── backend/
│   ├── config/db.js
│   ├── controllers/{auth,project,task,user}Controller.js
│   ├── middleware/{auth,role}Middleware.js
│   ├── models/{User,Project,Task}.js
│   ├── routes/{auth,project,task,user}Routes.js
│   ├── utils/generateToken.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/{Navbar,Sidebar,TaskCard,ProjectCard}.jsx
    │   ├── pages/{Landing,Login,Signup,Dashboard,Projects,ProjectDetails,Tasks}.jsx
    │   ├── context/AuthContext.jsx
    │   ├── services/api.js
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.js
    └── package.json
```

## Installation

### Backend
```bash
cd backend
cp .env.example .env   # set MONGO_URI and JWT_SECRET
npm install
npm run dev
```
Runs on `http://localhost:5000`.

### Frontend
```bash
cd frontend
npm install
npm run dev
```
Runs on `http://localhost:5173`. Configure `VITE_API_URL` in `frontend/.env` (defaults to `http://localhost:5000/api`).

## API Endpoints
### Auth
- `POST /api/auth/register` — { name, email, password, role }
- `POST /api/auth/login` — { email, password }

### Projects (auth required)
- `GET /api/projects`
- `POST /api/projects` *(admin)*
- `GET /api/projects/:id`
- `PUT /api/projects/:id` *(admin)*
- `DELETE /api/projects/:id` *(admin)*
- `POST /api/projects/:id/members` *(admin)* — { userId }
- `DELETE /api/projects/:id/members/:userId` *(admin)*

### Tasks (auth required)
- `GET /api/tasks?projectId=...`
- `POST /api/tasks` *(admin)*
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id` *(admin)*

### Users
- `GET /api/users` *(admin)*
- `GET /api/users/me`

## Validations
- Email format & uniqueness
- Password min 6 chars
- Required fields enforced via Mongoose
- Task deadline must be a future date
- Role-based route protection middleware

## Deployment
### Railway (backend)
1. Push repo to GitHub.
2. New Railway project → Deploy from repo → root: `backend`.
3. Add env vars: `MONGO_URI`, `JWT_SECRET`, `PORT`, `CLIENT_URL`.
4. Start command: `npm start`.

### Vercel (frontend)
1. Import repo → root: `frontend`.
2. Build: `npm run build` → Output: `dist`.
3. Env: `VITE_API_URL=https://<your-backend>.up.railway.app/api`.

## License
MIT
