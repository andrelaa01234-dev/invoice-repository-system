# 💼 Invoice Payment System
Project generated automatically.

A full-stack **Invoice & Payment Management System** built with:

- **Backend:** Node.js, Express, TypeScript, Prisma ORM, Zod, JWT, Winston  
- **Frontend:** React, TypeScript, Vite, Material-UI (MUI)  
- **Database:** PostgreSQL  
- **Node Version:** `v20.19.0`
- **Dev Tools:** ESLint, Prettier, Husky, Lint-Staged  

---

## 🧩 Features

✅ User registration & login (JWT authentication)  
✅ Create, update, and view invoices  
✅ Record and track payments  
✅ Generate downloadable PDF invoices  
✅ Secure backend validation with Zod  
✅ Error & activity logging using Winston  
✅ Rate limiting and security middleware (Helmet, CORS, etc.)  
✅ Prisma ORM with migrations & seeding support  
✅ Docker support for full containerized setup  
✅ Git hooks for clean commits using **Husky + Prettier + Lint-Staged**
---

## 🧰 Requirements

Before starting, make sure you have the following installed:

- **Node.js** `v20.19.0` (LTS)
- **npm** or **yarn**
- **PostgreSQL** (v14 or later recommended)
- **Docker** *(optional, for containerized setup)*

---

## 🚀 Getting Started

### 1️⃣ Clone the repo

```bash
git clone https://github.com/************/invoice-payment-system.git
cd invoice-payment-system


## Setup the backend

cd backend
cp .env.example .env
npm install

# Run Prisma commands
# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Optionally seed the database with dummy data
npm run prisma:seed

# Run Backend
npm run dev

## Setup the frontend

cd ../frontend
npm install
npm run dev

# Backend runs at http://localhost:8000
# Swagger runs at http://localhost:8000/apidocs
# Frontend runs at http://localhost:5173



---

## 🐳 Running with Docker

You can run the entire system (PostgreSQL, backend, frontend) using Docker Compose.

### 1️⃣ Build and start all services

```bash
docker-compose up --build
