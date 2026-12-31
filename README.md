# Deployment Tracker

## 1. Description
A MERN app that records which version of each application was deployed,
to which environment, when, and whether it succeeded. It replaces
scattered chat messages and spreadsheets with one searchable history.

## 2. Features
- Registration and login (hashed passwords, JWT)
- Record deployments with version, environment and notes
- Status: pending, success, failed, rolled-back
- Filter by environment and status
- Delete records
- Each user sees only their own data
- Input validation and error messages

## 3. Technologies
React 18, Vite, Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs

## 4. Architecture
React client → Express REST API → Mongoose → MongoDB

- `client/src`: login page, dashboard, API helper
- `server/src/routes`: authentication and deployment endpoints
- `server/src/models`: User and Deployment schemas
- `server/src/middleware`: token verification

## 5. Installation
Requirements: Node.js and MongoDB (local or Atlas)

    git clone https://github.com/YOUR-USERNAME/deployment-tracker.git
    cd deployment-tracker/server
    npm install
    cp .env.example .env    # then set MONGO_URI and JWT_SECRET
    cd ../client
    npm install

## 6. Running
Terminal 1: `cd server` then `npm run dev`
Terminal 2: `cd client` then `npm run dev`
Open http://localhost:5173

Tests: `cd server` then `npm test` (credential validation only)

## 7. Screenshots
[Add login, dashboard and filter screenshots, or a demo video link]

## 8. AI development experience
The starter code was generated with an AI assistant (Claude).
I used Code0 to [what you actually did]. It helped with [...].
I had to correct [...].
