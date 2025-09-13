# Real-Time Polling Application Backend

## Setup Instructions
1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables in `.env`
4. Run database migrations: `npx prisma db push`
5. Start the server: `npm run dev`

## API Endpoints
- POST /api/users - Create user
- GET /api/users - Get all users
- POST /api/polls - Create poll
- GET /api/polls - Get all polls
- GET /api/polls/:id - Get poll by ID
- POST /api/votes - Cast vote
- GET /api/votes/poll/:pollId - Get votes for poll

## WebSocket Events
- joinPoll - Join poll room for live updates
- pollUpdate - Receive real-time vote counts

## Technologies Used
- Node.js + Express.js
- PostgreSQL + Prisma ORM
- Socket.io for WebSocket
- JWT for authentication
