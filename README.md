# 🛒 ShopHub — Full-Stack E-Commerce Application

A production-shaped, full-stack e-commerce application built with a modular,
enterprise-style architecture. Backend is a layered REST API (Express +
Sequelize + JWT); frontend is a modern SPA (React + Redux Toolkit + RTK Query +
Material UI). Ships with Swagger docs, automated tests, and Docker deployment.

> **Runs out of the box with zero external services** — the backend defaults to
> SQLite. Switch to MySQL/Postgres with a single env variable.

---

## ✨ Features

- **Auth** — register, login, JWT access + refresh tokens, role-based access (customer/admin)
- **Catalog** — products with search, category filter, price range, sorting, pagination
- **Cart** — persistent server-side cart with stock validation
- **Checkout** — transactional order placement (atomic stock decrement + cart clear)
- **Orders** — order history for customers, full order management for admins
- **Admin Dashboard** — product CRUD + order status management
- **API Docs** — interactive Swagger UI with JWT auth
- **Tests** — Jest + Supertest (backend), Vitest + React Testing Library (frontend)
- **DevOps** — Dockerfiles, docker-compose, Nginx, PM2

---

## 🏗️ Tech Stack

| Layer     | Technologies                                                        |
| --------- | ------------------------------------------------------------------- |
| Backend   | Node.js, Express, Sequelize ORM, JWT, Joi, Helmet, Swagger          |
| Database  | SQLite (default) · MySQL / PostgreSQL (configurable)                |
| Frontend  | React 18, Vite, Redux Toolkit, RTK Query, React Router, Material UI |
| Testing   | Jest, Supertest, Vitest, React Testing Library                      |
| DevOps    | Docker, docker-compose, Nginx, PM2                                  |

---

## 📁 Folder Structure

```text
ecommerce-app/
├── backend/
│   ├── src/
│   │   ├── config/            # env + database config
│   │   ├── database/
│   │   │   ├── models/        # Sequelize models + associations
│   │   │   ├── migrations/    # schema migrations
│   │   │   └── seeders/       # seed data (admin, categories, products)
│   │   ├── middlewares/       # auth, validate, error, rate-limit
│   │   ├── modules/           # feature modules (layered)
│   │   │   ├── auth/          #   ├─ *.routes / controller / service
│   │   │   ├── user/          #   ├─ *.repository / validation
│   │   │   ├── category/
│   │   │   ├── product/
│   │   │   ├── cart/
│   │   │   └── order/
│   │   ├── docs/              # Swagger spec
│   │   ├── utils/             # ApiError, ApiResponse, token, pagination
│   │   ├── app.js            # Express app
│   │   └── server.js         # entrypoint
│   └── tests/                # Jest + Supertest
├── frontend/
│   └── src/
│       ├── app/              # Redux store + RTK Query base api
│       ├── features/         # auth, products, cart, orders (slices + api)
│       ├── components/       # Navbar, ProductCard, Loader, ...
│       ├── pages/            # route pages
│       ├── layouts/          # MainLayout
│       ├── routes/           # ProtectedRoute
│       └── App.jsx           # router
├── docker-compose.yml
└── ecosystem.config.js       # PM2
```

Each backend module follows the same layered pattern:

```
routes → controller → service → repository → model
            ↑ validation (Joi)      ↑ Sequelize
```

---

## 🚀 Quick Start (Local)

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### 1. Backend

```bash
cd backend
cp .env.example .env        # defaults work out of the box (SQLite)
npm install
npm run migrate             # create tables
npm run seed                # seed admin + demo data
npm run dev                 # http://localhost:5000
```

### 2. Frontend (in a second terminal)

```bash
cd frontend
cp .env.example .env
npm install
npm run dev                 # http://localhost:5173
```

Open **http://localhost:5173**.

### Demo accounts

| Role     | Email              | Password      |
| -------- | ------------------ | ------------- |
| Admin    | admin@shop.com     | Admin@123     |
| Customer | customer@shop.com  | Customer@123  |

---

## 🔧 Environment Variables

### Backend (`backend/.env`)

| Variable             | Description                              | Default               |
| -------------------- | ---------------------------------------- | --------------------- |
| `PORT`               | API port                                 | `5000`                |
| `API_PREFIX`         | Base path for all routes                 | `/api/v1`             |
| `DB_DIALECT`         | `sqlite` \| `mysql` \| `postgres`        | `sqlite`              |
| `DB_STORAGE`         | SQLite file path                         | `./data/dev.sqlite`   |
| `DB_HOST/PORT/NAME`  | SQL connection (mysql/postgres)          | —                     |
| `DB_USER/PASSWORD`   | SQL credentials                          | —                     |
| `JWT_ACCESS_SECRET`  | Access token secret                      | _change me_           |
| `JWT_REFRESH_SECRET` | Refresh token secret                     | _change me_           |
| `JWT_ACCESS_EXPIRES` | Access token TTL                         | `15m`                 |
| `JWT_REFRESH_EXPIRES`| Refresh token TTL                        | `7d`                  |
| `CLIENT_URL`         | CORS allowed origin                      | `http://localhost:5173` |
| `ADMIN_EMAIL/PASSWORD` | Seeded admin credentials               | `admin@shop.com` / `Admin@123` |

### Frontend (`frontend/.env`)

| Variable        | Description                  | Default     |
| --------------- | ---------------------------- | ----------- |
| `VITE_API_URL`  | API base (proxied in dev)    | `/api/v1`   |

---

## 🗄️ Database Setup

The default SQLite database needs no installation. To use MySQL/Postgres:

```bash
# backend/.env
DB_DIALECT=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=ecommerce
DB_USER=root
DB_PASSWORD=yourpassword
```

Then install the driver (already in optionalDependencies) and run migrations.

### Migration & Seed Commands

```bash
npm run migrate         # apply all migrations
npm run migrate:undo    # roll back all migrations
npm run seed            # apply all seeders
npm run seed:undo       # remove seeded data
```

---

## 📖 API Documentation (Swagger)

With the backend running, open:

```
http://localhost:5000/api-docs
```

- Click **Authorize**, paste an access token from `POST /auth/login`
- Raw spec available at `http://localhost:5000/api-docs.json`

### Core Endpoints

| Method | Endpoint                  | Access   | Description                |
| ------ | ------------------------- | -------- | -------------------------- |
| POST   | `/auth/register`          | Public   | Create account             |
| POST   | `/auth/login`             | Public   | Login, returns tokens      |
| POST   | `/auth/refresh`           | Public   | Refresh access token       |
| GET    | `/auth/me`                | Auth     | Current user               |
| GET    | `/products`               | Public   | List (filter/sort/page)    |
| GET    | `/products/:id`           | Public   | Product detail             |
| POST   | `/products`               | Admin    | Create product             |
| PUT    | `/products/:id`           | Admin    | Update product             |
| DELETE | `/products/:id`           | Admin    | Delete product             |
| GET    | `/categories`             | Public   | List categories            |
| GET    | `/cart`                   | Auth     | Get cart                   |
| POST   | `/cart/items`             | Auth     | Add item                   |
| PUT    | `/cart/items/:productId`  | Auth     | Update quantity            |
| DELETE | `/cart/items/:productId`  | Auth     | Remove item                |
| POST   | `/orders/checkout`        | Auth     | Place order                |
| GET    | `/orders`                 | Auth     | My order history           |
| GET    | `/orders/all`             | Admin    | All orders                 |
| PATCH  | `/orders/:id/status`      | Admin    | Update order status        |

---

## 🧪 Testing

```bash
# Backend (Jest + Supertest, in-memory SQLite)
cd backend && npm test

# Frontend (Vitest + React Testing Library)
cd frontend && npm test
```

---

## 🐳 Docker Setup

Build and run the entire stack (frontend + backend + MySQL) with one command:

```bash
docker compose up --build
```

| Service   | URL                          |
| --------- | ---------------------------- |
| Frontend  | http://localhost:8080        |
| Backend   | http://localhost:5000        |
| Swagger   | http://localhost:5000/api-docs |

The backend container runs migrations + seeds automatically on startup.
Nginx serves the built SPA and proxies `/api` to the backend.

---

## 🚢 Deployment Steps

### Option A — Docker (recommended)
1. Set strong secrets in `docker-compose.yml` (JWT secrets, DB password).
2. `docker compose up --build -d`
3. Point your reverse proxy / domain at port `8080`.

### Option B — PM2 (backend) + static host (frontend)
```bash
# Backend
cd backend && npm install --omit=dev
npm run migrate && npm run seed
pm2 start ../ecosystem.config.js --env production

# Frontend
cd frontend && npm install && npm run build
# Serve frontend/dist with Nginx / any static host
```

---

## 🧱 Architecture Notes

- **Layered modules** keep HTTP, business logic, and data access cleanly separated.
- **Repository layer** isolates Sequelize so the ORM can be swapped without touching services.
- **Centralized error handling** maps domain + Sequelize errors to consistent JSON envelopes.
- **Joi validation** runs as middleware before controllers; invalid input never reaches services.
- **Transactional checkout** guarantees stock and order consistency.
- **RTK Query** handles client caching, refetching, and tag-based invalidation.

---

## 📝 License

MIT — built as a portfolio / reference project.
