# 🐾 PawHome – Pet Adoption Portal

A full-stack MERN application that connects pet adopters with shelters. PawHome provides a platform to discover pets, manage adoption applications, save favourites, and monitor shelter activities.

## 🌐 Live Application

| Service | Link |
|---|---|
| Frontend | [PawHome – Live Website](https://pawhome-frontend.onrender.com) |
| Backend API Health | [Check Backend Status](https://pawhome-backend-4f68.onrender.com/api/health) |

[View Database ER Diagram](docs/database-erd.md)

## ✨ Key Features

- **Role-based access:** Adopter, Shelter, and Admin accounts.
- **Pet Management:** Create, view, update, and delete pet listings.
- **Pet Discovery:** Filter pets by species, breed, and age.
- **Adoption Applications:** Submit applications and track their status.
- **Favourites:** Save and manage favourite pets.
- **Shelter Dashboard:** Manage listings and review adoption applications.
- **Analytics:** View shelter statistics and adoption activity.
- **Admin Dashboard:** Monitor users, pets, applications, and adoption statistics.
- **Secure Authentication:** Password hashing, JWT access and refresh tokens, and role-based authorization.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, React Router, Context API |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| Security | Helmet, CORS, Rate Limiting |
| API Testing | Postman |
| Deployment | Render |

## 📁 Project Structure

```text
PawHome/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── frontend/
│   └── src/
├── docs/
│   ├── database-erd.md
│   └── screenshots/
├── postman/
│   └── PawHome.postman_collection.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/ChaitanyaPal-developer/PawHome-MERN-Capstone.git
cd PawHome-MERN-Capstone
```

### 2. Configure the Backend

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the required environment variables:

- `MONGO_URI`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `CLIENT_URL`
- `COOKIE_SECURE`

For local HTTP development, set `COOKIE_SECURE=false`.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

Health check: `http://localhost:5000/api/health`

### 3. Configure the Frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file using `.env.example` as a reference.

Set `VITE_API_URL` to:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## 👥 Application Workflow

1. Register or log in as an adopter or shelter.
2. Shelters create and manage pet listings.
3. Adopters browse pets, apply for adoption, and save favourites.
4. Shelters review applications and approve or reject them.
5. Admins monitor platform activity and manage user roles.

## 🔌 API Documentation

All API endpoints are prefixed with `/api`.

| Module | Method | Endpoint |
|---|---|---|
| Health | GET | `/health` |
| Register | POST | `/auth/register` |
| Login | POST | `/auth/login` |
| Refresh Token | POST | `/auth/refresh` |
| Logout | POST | `/auth/logout` |
| Current User | GET | `/auth/me` |
| List Pets | GET | `/pets` |
| Get Pet | GET | `/pets/:id` |
| Create Pet | POST | `/pets` |
| Update Pet | PATCH | `/pets/:id` |
| Delete Pet | DELETE | `/pets/:id` |
| List Favourites | GET | `/favourites` |
| Add Favourite | POST | `/favourites/:petId` |
| Remove Favourite | DELETE | `/favourites/:petId` |
|

## API Testing Screenshots

The following screenshots demonstrate successful API testing using Postman.

| Test | Screenshot |
|---|---|
| API Health Check | ![Health Check](docs/screenshots/01-api-health.png) |
| Login Success | ![Login](docs/screenshots/02-login-success.png) |
| Current User | ![Current User](docs/screenshots/03-current-user.png) |
| List Pets | ![List Pets](docs/screenshots/04-list-pets.png) |
| Get Pet Details | ![Pet Details](docs/screenshots/05-get-pet.png) |
| Add Favourite | ![Add Favourite](docs/screenshots/06-add-favourite.png) |
| List Favourites | ![Favourites](docs/screenshots/07-list-favourites.png) |
| Apply for Pet | ![Apply for Pet](docs/screenshots/08-apply-for-pet.png) |
| My Applications | ![My Applications](docs/screenshots/09-my-applications.png) |
| Shelter Applications | ![Shelter Applications](docs/screenshots/10-shelter-applications.png) |
| Approve Application | ![Approve Application](docs/screenshots/11-approve-application.png) |
| Shelter Analytics | ![Shelter Analytics](docs/screenshots/12-shelter-analytics.png) |
| Admin Overview | ![Admin Overview](docs/screenshots/13-admin-overview.png) |
| Admin Users | ![Admin Users](docs/screenshots/14-admin-users.png) |



NAME- Chaitanya Pal
Course- B.Tech CSE section D
Roll No.- 2501010262
Topic no. 15
