AIRMAN Core Backend – Level 1 Foundation
Overview

This project implements the foundational backend for AIRMAN Core including:

Authentication (JWT-based)

Role-Based Access Control (Admin, Instructor, Student)

Learning Module (Course → Module → Lesson → Quiz)

Quiz Attempts with Score Calculation

PostgreSQL + Prisma ORM

Structured relational schema

The system is designed with production-oriented database modeling and clean separation of concerns.

Tech Stack

Backend:

Node.js

Express

PostgreSQL

Prisma ORM

JWT Authentication

bcrypt password hashing

Architecture Overview

Layered Structure:

routes/

controllers/

middleware/

prisma/

utils/

Relational Flow:

User
→ Course
→ Module
→ Lesson
→ Question
→ Attempt

Setup Instructions

Clone repository

git clone <your_repo_url>
cd airman-backend

Install dependencies

npm install

Setup environment variables

Create .env file:

DATABASE_URL=postgresql://user:password@localhost:5432/airman
JWT_SECRET=your_secret

Run migrations

npx prisma migrate dev

Start server

npm run dev

Server runs at:

http://localhost:5000
Demo Credentials

Admin:

email: admin@test.com

password: 123456

Instructor:

email: inst2@test.com

password: 123456

Student:

email: student@test.com

password: 123456

Key Features Implemented

Authentication:

Hashed passwords using bcrypt

JWT token issuance

Role-based route protection

Backend-level RBAC enforcement

Learning Module:

Course creation (Instructor only)

Module creation

Lesson types (VIDEO, ARTICLE, QUIZ)

Quiz question storage

Quiz attempt tracking

Score calculation

Nested course structure endpoint

API Sample

Create Course:

POST /api/courses

{
"title": "Node.js Mastery",
"description": "Complete backend course"
}

Get Course Structure:

GET /api/courses/1/structure

Architectural Decisions

Prisma chosen for relational clarity and type safety

Explicit foreign key relations for data integrity

Unique enrollment constraint to prevent duplicate registrations

Role-based middleware to enforce backend security boundaries

Structured error handling in controllers

Tradeoffs

Due to time constraints, scheduling module, Dockerization, CI/CD, and automated tests were deprioritized in favor of delivering a stable and production-minded Learning module foundation.
