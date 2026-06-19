# PropSpace — Full-Stack Property Listing Application

> A production-ready full-stack web application built with React.js (Vite) on the frontend and Node.js/Express with MongoDB on the backend.

---

## 📋 Project Overview

PropSpace is a premium real estate marketplace where users can:
- **Browse** active property listings (public feed with search & filters)
- **Register / Login** securely (JWT-based authentication, bcrypt password hashing)
- **Create, Edit, Delete** their own property listings (CRUD with server-side ownership guards)
- **View** detailed property information with a bento-grid photo gallery
- **Manage** their account profile and change passwords securely

---

## 🏗️ Architecture

```
Node.js Exam/
├── frontend/          # React + Vite SPA
│   └── src/
│       ├── components/    # Layout, ProtectedRoute
│       ├── context/       # AuthContext (global auth state)
│       ├── pages/         # Feed, Login, PropertyDetails, MyListings, CreateListing, EditListing, Profile
│       └── services/      # Axios API client with JWT interceptors
│
└── backend/           # Node.js / Express REST API
    ├── config/        # MongoDB connection (Mongoose)
    ├── controllers/   # authController, propertyController
    ├── middleware/     # JWT auth middleware (protect)
    ├── models/        # User, Property (Mongoose schemas)
    └── routes/        # authRoutes, propertyRoutes
```

---

## 🛠️ Tech Stack

| Layer      | Technology                            |
|------------|---------------------------------------|
| Frontend   | React 19, Vite 8, React Router v6     |
| Styling    | Tailwind CSS v4 (`@tailwindcss/vite`) |
| HTTP       | Axios (with JWT interceptors)         |
| Backend    | Node.js, Express 4                    |
| Database   | MongoDB + Mongoose                    |
| Auth       | JWT (jsonwebtoken), bcryptjs (salted) |
| Dev Server | Nodemon                               |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB running locally on `mongodb://127.0.0.1:27017`

### 1. Backend Setup
```bash
cd backend
npm install
# Edit .env if needed (PORT, MONGO_URI, JWT_SECRET)
npm run dev
```
Backend runs on: **http://localhost:5000**

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: **http://localhost:5173**

---

## 🔐 Security Features

- **Salted & Hashed Passwords** — bcryptjs with salt rounds = 10
- **JWT Authentication** — 30-day tokens, verified server-side on every protected request
- **Object Ownership Guards** — Only the property author can edit or delete their listing (server enforced, 403 if violated)
- **Protected Routes** — Client-side `ProtectedRoute` component + server-side middleware
- **Global Axios Interceptors** — Auto-attach Bearer token; auto-logout on 401

---

## 🌱 Seed Data

On first startup, the backend auto-seeds:
- **1 user account**: `alexander.vance@propspace.com` / `password123`
- **6 property listings** across New York, San Francisco, Palo Alto, Beverly Hills, and Malibu

---

## 📡 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint    | Access  | Description          |
|--------|-------------|---------|----------------------|
| POST   | /register   | Public  | Create new account   |
| POST   | /login      | Public  | Login & get JWT      |
| GET    | /profile    | Private | Get own profile      |
| PUT    | /profile    | Private | Update profile       |
| PUT    | /password   | Private | Change password      |

### Properties (`/api/properties`)
| Method | Endpoint       | Access  | Description                    |
|--------|----------------|---------|--------------------------------|
| GET    | /              | Public  | Get all active listings        |
| GET    | /:id           | Public  | Get single listing             |
| GET    | /my-listings   | Private | Get authenticated user's listings |
| POST   | /              | Private | Create new listing             |
| PUT    | /:id           | Private | Update listing (owner only)    |
| DELETE | /:id           | Private | Delete listing (owner only)    |
