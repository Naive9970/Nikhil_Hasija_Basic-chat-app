# Basic Chat App - React Version

A real-time chat application built with React, Express, and Socket.io.

## Features

- User login with username
- Real-time messaging between connected users
- Server-side message logging
- Responsive design
- Socket.io for WebSocket communication

## Project Structure

```
Basic Chat App/
├── public/
│   └── index.html          # React root HTML
├── src/
│   ├── components/
│   │   ├── LoginComponent.js   # Login form component
│   │   └── ChatComponent.js    # Chat interface component
│   ├── App.js              # Main app component with socket logic
│   ├── App.css             # Styling
│   └── index.js            # React entry point
├── index.js                # Express/Node.js backend
└── package.json            # Dependencies and scripts
```

## Installation

1. Install dependencies:
```bash
npm install
```

## Running the Application

### Option 1: Run both backend and frontend concurrently
```bash
npm run dev
```

This will start:
- React development server on `http://localhost:3000`
- Node.js backend on `http://localhost:4000`

### Option 2: Run backend and frontend separately

**Terminal 1 - Start the backend:**
```bash
npm run server
```
Backend runs on `http://localhost:4000`

**Terminal 2 - Start the React frontend:**
```bash
npm start
```
Frontend runs on `http://localhost:3000`

## Usage

1. Open `http://localhost:3000` in your browser
2. Enter a username and click "Login"
3. Open another browser tab/window and repeat step 2 with a different username
4. Send messages from either tab - they will appear on both!
5. Messages are also logged to the terminal where the backend is running

## Backend Console Output

When users send messages, the terminal will display:
```
✓ User logged in: username (socket-id)
💬 [username]: message text
✗ User disconnected: username
```

## Technology Stack

- **Frontend**: React 18, Socket.io Client
- **Backend**: Node.js, Express, Socket.io
- **Styling**: CSS3
- **Real-time Communication**: WebSocket (Socket.io)

## Scripts

- `npm start` - Start React development server
- `npm run server` - Start Node.js backend
- `npm run dev` - Run both backend and frontend concurrently
- `npm run build` - Build React app for production
- `npm test` - Run tests

## Notes

- The default backend port is 4000 (configurable with `PORT` environment variable)
- The default React port is 3000 (configurable with `PORT` environment variable)
- For production, run `npm run build` to create an optimized build
