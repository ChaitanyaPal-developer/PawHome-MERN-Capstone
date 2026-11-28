# PawHome – Pet Adoption Portal (MERN)

A MERN capstone starter implementation for the supplied topic 15 requirements:
- Roles: adopter, shelter, admin
- Pet CRUD, species/breed/age filters, vaccination status and photo URL
- Adoption applications: pending, approved, rejected
- Per-user favourites
- Shelter analytics using MongoDB aggregation
- MVC backend, validation, bcrypt, JWT access + refresh tokens, RBAC,
  indexes, central error handling, React Router, Context API and controlled forms

## Prerequisites
- Node.js 20+ and npm
- MongoDB Community Server or a MongoDB Atlas connection
- Git (optional)

## 1. Configure and run the backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Edit `.env` and set `MONGO_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`,
`CLIENT_URL`, and `COOKIE_SECURE` as appropriate. For local HTTP development,
use `COOKIE_SECURE=false`.

Backend runs at `http://localhost:5000`; health check: `GET /api/health`.

## 2. Configure and run the frontend
In a second terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`.

## 3. Create the first admin
Register a normal account in the app. Then, from `backend/`, run:
```bash
npm run make-admin -- your-email@example.com
```
This promotes that account to admin. Do not expose this script in production.

## 4. Main workflow
1. Register as adopter or shelter (role selection is available on registration).
2. A shelter adds pets from its dashboard.
3. An adopter browses, filters, favourites and applies for a pet.
4. The shelter reviews applications and approves/rejects them.
5. Admin can view users and all pets, and change user roles.

## 5. API overview
All routes are prefixed with `/api`.
- Auth: `POST /auth/register`, `POST /auth/login`, `POST /auth/refresh`,
  `POST /auth/logout`, `GET /auth/me`
- Pets: `GET /pets`, `GET /pets/:id`, `POST /pets`, `PATCH /pets/:id`,
  `DELETE /pets/:id`
- Applications: `POST /applications`, `GET /applications/mine`,
  `GET /applications/shelter`, `PATCH /applications/:id/status`
- Favourites: `GET /favourites`, `POST /favourites/:petId`,
  `DELETE /favourites/:petId`
- Shelter analytics: `GET /analytics/shelter`
- Admin: `GET /admin/overview`, `GET /admin/users`,
  `PATCH /admin/users/:id/role`

Protected endpoints require `Authorization: Bearer <accessToken>`.
Refresh token is held in an HttpOnly cookie.

## 6. Postman
Import `postman/PawHome.postman_collection.json`. First register/login and copy
the returned `accessToken` into the collection's `accessToken` variable. For
refresh/logout, Postman should retain the refresh cookie automatically when
cookie handling is enabled.

## Notes
- Pet photos are represented by URLs, as required by the topic; upload storage is
  intentionally not included.
- This is an educational capstone implementation. Before production use, add
  rate limiting, email verification, CSRF protection appropriate to your
  deployment, audit logging, stronger admin provisioning and security review.
- Never commit `.env` or real secrets.
