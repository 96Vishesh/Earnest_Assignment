# Task Management System

A full-stack task management application built with **Node.js**, **TypeScript**, **Next.js**, and **PostgreSQL**.

## Features

### Backend
- ✅ JWT Authentication (Access + Refresh Tokens)
- ✅ User Registration & Login
- ✅ Password Hashing with bcrypt
- ✅ RESTful API with Express.js
- ✅ PostgreSQL Database with Prisma ORM
- ✅ Task CRUD Operations
- ✅ Pagination, Filtering, and Search
- ✅ Input Validation with Zod
- ✅ Error Handling

### Frontend
- ✅ Next.js 14 with App Router
- ✅ TypeScript
- ✅ Responsive Design
- ✅ Authentication Pages (Login/Register)
- ✅ Task Dashboard with Filtering
- ✅ Create/Edit/Delete Tasks
- ✅ Toggle Task Status
- ✅ Toast Notifications
- ✅ Modern UI with Dark Theme

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend Runtime | Node.js |
| Backend Language | TypeScript |
| Backend Framework | Express.js |
| ORM | Prisma |
| Database | PostgreSQL |
| Authentication | JWT |
| Password Hashing | bcrypt |
| Frontend Framework | Next.js 14 |
| Frontend Language | TypeScript |
| Styling | CSS |

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (installed and running)
- npm or yarn

## Setup Instructions

### 1. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE task_manager;
```

### 2. Backend Setup

```powershell
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Update .env file with your database credentials
# DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/task_manager?schema=public"

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Start development server
npm run dev
```

The backend server will run on `http://localhost:5000`

### 3. Frontend Setup

```powershell
# Navigate to frontend folder (in a new terminal)
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The frontend application will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user
- `GET /auth/me` - Get current user

### Tasks
- `GET /tasks` - Get all tasks (with pagination, filtering, search)
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get task by ID
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task
- `PATCH /tasks/:id/toggle` - Toggle task status

## Environment Variables

### Backend (`.env`)
```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/task_manager?schema=public"
JWT_ACCESS_SECRET="your-access-secret"
JWT_REFRESH_SECRET="your-refresh-secret"
ACCESS_TOKEN_EXPIRY="15m"
REFRESH_TOKEN_EXPIRY="7d"
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Project Structure

```
Assignment/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   ├── prisma/
│   │   └── schema.prisma
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── app/
    │   ├── components/
    │   ├── context/
    │   ├── lib/
    │   └── types/
    ├── package.json
    └── tsconfig.json
```

## Usage

1. **Register**: Create a new account at `/register`
2. **Login**: Sign in at `/login`
3. **Dashboard**: View and manage your tasks at `/dashboard`
4. **Create Task**: Click "Add Task" button
5. **Edit Task**: Click "Edit" on any task card
6. **Delete Task**: Click "Delete" on any task card
7. **Toggle Status**: Click "Toggle Status" to cycle through PENDING → IN_PROGRESS → COMPLETED
8. **Filter**: Use the status dropdown to filter tasks
9. **Search**: Use the search box to find tasks by title

## Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT-based authentication
- HTTP-only cookies for refresh tokens
- Token auto-refresh on expiry
- Protected API routes
- Input validation on all endpoints


## Author

Vishesh Srivastava

completed on - 23rd January 2026
For Earnest Fintech Limited Assesment
