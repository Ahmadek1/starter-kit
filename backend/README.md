# Backend API

Express.js backend for the starter kit application.

## Features

- Express.js server with ES6 modules
- CORS enabled for frontend communication
- Security middleware (Helmet)
- Request logging (Morgan)
- Environment variable support
- Sample API routes
- Error handling middleware

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create your environment file:
   ```bash
   cp .env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:5000`

## Available Scripts

- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon
- `npm test` - Run tests (not implemented yet)

## API Endpoints

### Health Check
- `GET /health` - Server health status

### API Routes
- `GET /api` - API information
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user

## Environment Variables

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)

## Project Structure

```
backend/
├── routes/
│   └── api.js          # API routes
├── server.js           # Main server file
├── package.json        # Dependencies and scripts
├── .env               # Environment variables
├── .gitignore         # Git ignore rules
└── README.md          # This file
```