# Project Setup and Notes

This project demonstrates an Express + TypeScript API with modular authentication and user management.

## Setup Steps

1. Initialize a new npm project
   - `npm init -y`
2. Install TypeScript
   - `npm i -D typescript`
3. Generate a TypeScript config file
   - `npx tsc --init`
4. Install Express
   - `npm i express`
5. Install Express type definitions
   - `npm i --save-dev @types/express`
6. Install dotenv for environment variables
   - `npm i dotenv`
7. Install `tsx` for TypeScript execution
   - `npm i -D tsx`
8. Install PostgreSQL client
   - `npm i pg`
9. Install PostgreSQL type definitions
   - `npm i --save-dev @types/pg`

## Project Structure

- `src/`
  - `app.ts`
  - `server.ts`
  - `config/`
    - `db.ts`
    - `env.ts`
  - `modules/`
    - `auth/`
      - `auth.controller.ts`
      - `auth.interface.ts`
      - `auth.router.ts`
      - `auth.service.ts`
    - `users/`
      - `user.controller.ts`
      - `user.interface.ts`
      - `user.router.ts`
      - `user.service.ts`
  - `router/`
    - `index.ts`
  - `shared/`
    - `catchAsync.ts`
    - `types/`
      - `index.ts`
      - `loginUser.ts`
      - `sendRes.ts`
      - `user.ts`
  - `utils/`
    - `sendRes.ts`

## Key Features

- Database configuration
- Environment variable support
- Typed interfaces for request/response objects
- Shared utility functions, including response helpers and `catchAsync`
- Express middleware for JSON parsing
- Modular API design with separate routes, controllers, services, and interfaces
- Authentication module
- User module

## Authentication and Security

1. Install bcryptjs for password hashing
   - `npm i bcryptjs`
2. Install JSON Web Token support
   - `npm i jsonwebtoken`
3. Install type definitions for JWT
   - `npm i --save-dev @types/jsonwebtoken`
4. Create a login system with token-based authentication

## Notes

- Use `express.json()` middleware to parse incoming JSON requests.
- Keep authentication and user logic separated in individual modules.
- Configure the database and environment variables in `src/config/db.ts` and `src/config/env.ts`.

