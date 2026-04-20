# Budget Tracker Platform - Implementation Plan

This document outlines the architecture and execution strategy for the **production-ready Budget Tracker application** (Web + Mobile), starting with Phase 1.

## User Review Required

> [!IMPORTANT]
> The prompt mentioned `[PASTE YOUR PRISMA SCHEMA HERE]`, but the schema was missing from your prompt. 
> I have proposed a standard schema for the Budget Tracker below based on your requirements. Please review it carefully. If you have your own specific schema, please provide it so I can replace this one!

## Architecture Overview

**Core Stack:**
- **Backend**: NestJS, Prisma, PostgreSQL, Redis (BullMQ), AWS S3
- **Web App**: Next.js (App Router), Tailwind CSS, React Query
- **Mobile App**: React Native (Expo), React Navigation
- **Payments**: Stripe
- **AI**: FastAPI (Future Phase)

## Proposed Changes (Phase 1: Backend Setup)

### System & Core
Initialize the core NestJS application and set up the database structure.
* Initialize a standard NestJS project in a `backend` directory.
* Install and configure `prisma` and `@prisma/client`.
* Establish connection to a PostgreSQL database.

#### [NEW] `backend/prisma/schema.prisma`
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id           String        @id @default(uuid())
  email        String        @unique
  password     String
  firstName    String?
  lastName     String?
  stripeId     String?
  role         Role          @default(USER)
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  accounts     Account[]
  categories   Category[]    // User-specific custom categories
  transactions Transaction[]
  receipts     Receipt[]
}

enum Role {
  USER
  ADMIN
  PREMIUM
}

model Account {
  id           String        @id @default(uuid())
  userId       String
  name         String
  type         AccountType
  balance      Decimal       @default(0.0)
  currency     String        @default("USD")
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  user         User          @relation(fields: [userId], references: [id], onDelete: Cascade)
  transactions Transaction[]

  @@index([userId])
}

enum AccountType {
  CASH
  BANK
  CREDIT
}

// ... Additional models (Transaction, Category, Receipt, etc.) will be added in Phase 2
```

### Auth & User Modules
Implement secure authentication and user management.

* **DTOs**: `SignupDto`, `LoginDto` with `class-validator`.
* **Guards & Strategies**: `JwtAuthGuard`, `LocalStrategy`, `JwtStrategy`.
* **Interceptors**: Global response mapping and error handling filters.

#### [NEW] `backend/src/users/users.module.ts` (and related files)
* `UsersService`: Methods for `create`, `findOneByEmail`, `findById`.
* `UserController`: Basic endpoints to fetch current authenticated user profile.

#### [NEW] `backend/src/auth/auth.module.ts` (and related files)
* `AuthService`: Password hashing (bcrypt), validating users, and generating JWTs.
* `AuthController`: `/auth/signup` and `/auth/login` REST endpoints.

## Open Questions

> [!WARNING]
> 1. **Prisma Schema**: Are you okay with the base Prisma schema provided above, or do you have a specific schema you wanted to paste?
> 2. **PostgreSQL Setup**: Do you have a local PostgreSQL instance running or should I include a `docker-compose.yml` to easily spin up Postgres + Redis?
> 3. **Validation**: Do you have any strict password strength requirements (e.g., minimum length, special characters)?

## Verification Plan

### Automated Tests
- Run NestJS e2e tests setup (`npm run test:e2e`) if applicable.
- Make POST requests to `/api/v1/auth/signup` and `/api/v1/auth/login` to ensure JWTs are correctly generated.
- Call a protected route (e.g., `/api/v1/users/me`) with the JWT to confirm the Auth Guard is working appropriately.

### Manual Verification
- Inspect the PostgreSQL database to ensure tables are created with proper constraints.
- Test endpoint failure cases (e.g. invalid emails, short passwords) to confirm `class-validator` and global error handling interceptors return standardized API errors.
