# Task Manager for Software Company

A full-stack task management application built with Next.js, Node.js, Express, and MySQL.

## Features

- **Authentication**: Email/password registration and login with JWT
- **Project Management**: Create, edit, delete projects with categories and status tracking
- **Task Management**: Full CRUD with status workflow, priorities, and assignments
- **Team Collaboration**: Add/remove team members to projects
- **Dashboard**: Overview of projects, tasks, and statistics
- **Notifications**: In-app notification system
- **Search & Filtering**: Filter tasks by status, priority, project, and search

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Node.js, Express, TypeScript
- **Database**: MySQL
- **Auth**: JWT (JSON Web Tokens)
- **File Storage**: Cloudinary (ready to integrate)

## Project Structure

```
taskmanager/
├── backend/
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── projects/
│   │   │   ├── tasks/
│   │   │   ├── comments/
│   │   │   └── notifications/
│   │   ├── common/
│   │   ├── config/
│   │   ├── database/
│   │   └── middleware/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── types/
│   └── package.json
└── features_and_outline.txt
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- MySQL 8+
- npm or yarn

### Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE taskmanager;
```

2. Update `backend/.env` with your database credentials

3. Run migrations:
```bash
cd backend
npm install
npm run migrate
```

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

The API will run on http://localhost:5000

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app will run on http://localhost:3000

### Environment Variables

**Backend (.env)**:
```
PORT=5000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=taskmanager
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

**Frontend**:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Projects
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/projects/:id` - Get project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Tasks
- `GET /api/tasks` - List tasks (with filters)
- `POST /api/tasks` - Create task
- `GET /api/tasks/:id` - Get task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Users
- `GET /api/users` - List users
- `GET /api/users/:id` - Get user
- `PUT /api/users/:id` - Update user

### Notifications
- `GET /api/notifications` - List notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/mark-all-read` - Mark all as read

## Deployment (VPS)

### Using PM2

```bash
# Build backend
cd backend
npm run build

# Start with PM2
pm2 start dist/index.js --name taskmanager-api

# Build frontend
cd frontend
npm run build

# Start with PM2
pm2 start npm --name taskmanager-ui -- start
```

### Nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## License

MIT
