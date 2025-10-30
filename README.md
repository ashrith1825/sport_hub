# SportSphere (Blueprint)

This repository contains a single-file blueprint (`index.html`) embedding virtual files for a MEAN-style app:

- Backend API (Express + Mongoose): CRUD for events and nested reviews
- Angular frontend (source files): list, detail, add/edit event, add/edit review

## Quick start (Backend)

1. Extract embedded files:
   - node .\\scripts\\extract-sportsphere.js
2. Install backend dependencies and run:
   - cd backend
   - npm install
   - npm run dev
3. Seed sample data (optional):
   - npm run seed

The API will run on http://localhost:3000. Test endpoints such as GET /api/events.

## MongoDB

Defaults to local MongoDB at mongodb://127.0.0.1:27017/sportsphere (see backend/.env). Update to MongoDB Atlas by replacing MONGO_URI.

## Frontend (Angular)

1. Create an Angular workspace (Angular CLI) and install Leaflet.
2. Copy files from `frontend/angular/src` into your workspace `src/`.
3. Follow Tailwind CSS setup for Angular, then run `ng serve`.

## Notes

This single-file approach is for instructional purposes. In production, keep backend and frontend in separate projects with proper build tooling.
    