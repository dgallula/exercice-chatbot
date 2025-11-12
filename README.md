# Chatbot Backend

A Node.js chatbot backend with OpenAI integration that provides a conversational AI assistant.

## Features

- 🤖 OpenAI GPT-4o-mini integration
- 📝 Structured JSON responses with `response` and `context` fields
- 🎯 Context-aware conversations
- 🚀 Express.js REST API
- 🔒 Environment variable configuration

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - Copy `.env.example` to `.env`
   - Add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_openai_api_key_here
     ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## API Endpoints

### POST `/chat`

Send a message to the chatbot.

**Request:**
```json
{
  "message": "What is Node.js?"
}
```

**Response:**
```json
{
  "response": "Node.js is a JavaScript runtime built on Chrome's V8 engine...",
  "context": "Discussion about Node.js runtime environment"
}
```

### GET `/health`

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Example Usage

```javascript
// Using fetch
const response = await fetch('http://localhost:3000/chat', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    message: 'Explain async/await in JavaScript'
  })
});

const data = await response.json();
console.log(data.response);
console.log(data.context);
```

## Project Structure

```
.
├── server.js          # Main server file
├── package.json       # Dependencies and scripts
├── .env.example       # Environment variables template
├── .gitignore        # Git ignore rules
└── README.md         # This file
```

## Requirements

- Node.js 18+ (for ES modules support)
- OpenAI API key

