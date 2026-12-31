# Deployment Tracker
Records which version of each application was deployed, to which environment, when, and whether it worked.

## Features
Register/login (JWT, bcrypt), record deployments, update status, delete, filter by environment and status. Each user sees only their own records.

## Stack and architecture
React (Vite) -> Express REST API -> MongoDB (Mongoose)

## API
POST /api/auth/register, POST /api/auth/login, GET/POST /api/deployments, PATCH/DELETE /api/deployments/:id

## Setup (Node 18.11+ and MongoDB, local or Atlas)
1. `cd server && npm install && cp .env.example .env` then edit `.env`
2. `npm run dev`
3. In a second terminal: `cd client && npm install && npm run dev`
4. Open http://localhost:5173

## Testing
`cd server && npm test` covers credential validation only. Test the other workflows manually.

## Known limitations
No roles or team sharing, no pagination, no login rate limiting, token kept in localStorage.

## Screenshots
Add yours here.

## AI development experience (Code0)
Fill in only what you actually did.

| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|
| | | | |
