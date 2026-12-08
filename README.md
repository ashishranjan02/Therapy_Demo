# Stillroom: Therapist Booking App (React + NestJS + MongoDB)

React (Vite) + Tailwind frontend, NestJS + Mongoose backend, JWT auth, 3 roles (customer, consultant, admin).

## Run it

Needs Node 18+ and MongoDB running locally (or an Atlas URI in `backend/.env`).

```bash
# Terminal 1: API
cd backend
npm install
npm run seed        # admin, 4 consultants, 3 customers, sample bookings
npm run start:dev   # http://localhost:5000/api

# Terminal 2: web app
cd frontend
npm install
npm run dev         # http://localhost:5173
```

## Demo logins

| Role | Email | Password |
|---|---|---|
| Admin | admin@demo.com | Admin@123 |
| Consultant | anita@demo.com (also kabir, sara, vikram) | Consult@123 |
| Customer | riya@demo.com (also aman, neha) | Customer@123 |

## Backend structure

```
src/
  main.ts                 bootstrap: /api prefix, CORS, ValidationPipe, exception filter
  app.module.ts           root module (Config, Mongoose, feature modules)
  database/               global module that registers the 3 Mongoose models
  schemas/                User, ConsultantProfile, Booking (+ unique slot index)
  common/                 @Auth('role') decorator, AuthGuard (JWT), RolesGuard, filter
  auth/                   register, login, me, update profile
  consultants/            public list + availability
  bookings/               customer create/list/cancel, consultant status update
  consultant-area/        consultant schedule + patients
  admin/                  stats, consultants, patients, bookings, activate/deactivate
  seed.ts                 demo data
```

## RBAC in one line

`@Auth('admin')` on a controller or method = must be logged in and have that role. Owner checks live in the services
(a customer's queries filter by `customer`, a consultant's by `consultant`).
