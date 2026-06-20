# Project Management Portal
Done by vtu24676-DHARUN M
A full-stack task management web application built with React 19, Express, and MongoDB.

## Features

- View all tasks in a responsive dashboard
- Create new tasks with validated forms
- Update task status (Pending / In Progress / Completed)
- Delete tasks
- Instant client-side + server-backed status filtering
- Dark mode with localStorage persistence
- Toast notifications, loading skeletons, and empty states

## Tech Stack

**Frontend:** React 19, React Router, Axios, Tailwind CSS, React Hook Form, React Toastify, Vite
**Backend:** Node.js, Express.js, Mongoose, dotenv, cors, helmet, morgan
**Database:** MongoDB

## Project Structure

```
project-root/
├── frontend/        # React + Vite client
└── backend/         # Express API server
```

## Prerequisites

- Node.js 18+
- MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string

## Installation & Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The API will run on `http://localhost:5000`.

### 2. Frontend

In a new terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The app will run on `http://localhost:5173`.

> Make sure MongoDB is running before starting the backend. If you use MongoDB Atlas, update `MONGO_URI` in `backend/.env`.

## Environment Variables

### backend/.env
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/project_management_portal
CLIENT_URL=http://localhost:5173
```

### frontend/.env
```
VITE_API_URL=http://localhost:5000/api
```

## API Documentation

Base URL: `http://localhost:5000/api`

### GET /tasks
Returns all tasks. Optional query param `?status=Pending|In Progress|Completed`.

**Response 200**
```json
[
  {
    "_id": "65f1...",
    "title": "Build Login",
    "description": "Create responsive login page",
    "status": "Pending",
    "createdAt": "2026-01-01T00:00:00.000Z"
  }
]
```

### GET /tasks/:id
Returns a single task by ID.

### POST /tasks
Creates a new task.

**Request**
```json
{
  "title": "Build Login",
  "description": "Create responsive login page with validation",
  "status": "Pending"
}
```
**Response:** `201 Created` with the created task.

### PUT /tasks/:id
Updates a task (partial updates supported).

**Request**
```json
{ "status": "Completed" }
```
**Response:** `200 OK` with the updated task.

### DELETE /tasks/:id
Deletes a task.

**Response:** `200 OK`
```json
{ "success": true, "message": "Task deleted", "id": "65f1..." }
```

## Validation Rules

| Field | Rule |
|---|---|
| title | required, min 3 characters |
| description | required, min 20 characters |
| status | required, one of `Pending`, `In Progress`, `Completed` |

Validation is enforced both on the frontend (React Hook Form) and backend (Mongoose schema).

## Build for Production

```bash
cd frontend
npm run build
```

Serve the `frontend/dist` folder with any static host, and run the backend with `npm start`.

## License

MIT

## Screenshots

Dashboard (empty state):

![Dashboard empty state](docs/dashboard.png)

Add Task form:

![Add Task form](docs/add-task.png)

Place the two screenshot files in `docs/` (names: `dashboard.png`, `add-task.png`) and commit & push to the repository to make them appear on GitHub.
