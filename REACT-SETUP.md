# React + Socket.io Setup Guide

## Installation

1. **Install all dependencies:**
   ```bash
   npm install
   ```

## Running the Application

You need to run both the backend server and the React frontend:

### Terminal 1 - Backend Server:
```bash
npm start
```
The server will run on `http://localhost:3000`

### Terminal 2 - React Frontend:
```bash
npm run client
```
The React app will run on `http://localhost:5173`

## Features

- ✅ Real-time communication with Socket.io
- ✅ Typing indicators
- ✅ Connection status indicator
- ✅ Token usage display for each message
- ✅ Total tokens counter
- ✅ Modern, responsive UI
- ✅ Message history
- ✅ Error handling

## Project Structure

```
.
├── server.js              # Backend server with Socket.io
├── package.json           # Dependencies and scripts
├── vite.config.js         # Vite configuration
├── index.html             # HTML entry point
├── src/
│   ├── main.jsx          # React entry point
│   ├── App.jsx           # Main App component
│   ├── App.css           # App styles
│   ├── index.css         # Global styles
│   └── components/
│       ├── Chat.jsx      # Chat component with Socket.io
│       └── Chat.css      # Chat styles
└── .env                   # Environment variables (API key)
```

## Socket.io Events

### Client → Server:
- `message` - Send a message to the chatbot

### Server → Client:
- `response` - Receive chatbot response
- `typing` - Typing indicator (true/false)
- `error` - Error messages
- `connect` - Connection established
- `disconnect` - Connection lost

## Usage

1. Make sure your `.env` file has a valid OpenAI API key
2. Start the backend server: `npm start`
3. Start the React app: `npm run client`
4. Open `http://localhost:5173` in your browser
5. Start chatting!

