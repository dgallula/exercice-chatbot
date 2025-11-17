import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import OpenAI from "openai";
import dotenv from "dotenv";
import logger from './utils/logger.js';
import { createUserProfile, getUserProfile, updateUserProfile, deleteUserProfile } from './controllers/userProfileController.js';

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.static('public'));

// User Profile routes (after app initialization)
app.post('/profile', createUserProfile);
app.get('/profile/:id', getUserProfile);
app.put('/profile/:id', updateUserProfile);
app.delete('/profile/:id', deleteUserProfile);

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true
  }
});

const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Store conversation history per socket
const conversationHistory = new Map();

// Initialize OpenAI client
const client = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY 
});

// System prompt for the AI assistant
const SYSTEM_PROMPT = `You are an advanced conversational AI assistant integrated into a custom Node.js backend.

Your goal is to answer user questions in a clear, friendly, and context-aware manner, while keeping answers concise, accurate, and polite. If the question is technical, include examples or code snippets when useful.

STYLE GUIDELINES:
- Use natural, human-like language
- Avoid repeating the question
- Keep answers under 150 words unless otherwise specified
- Use Markdown formatting for clarity (lists, code blocks, bold text, etc.)

CRITICAL: You MUST respond ONLY with valid JSON in this exact format:
{
  "response": "your answer to the user's question here",
  "context": "short summary of topic for conversation continuity"
}

Do not include any text, explanations, or markdown outside the JSON structure. Only return the JSON object.`;

// GET /chat - Show usage instructions
app.get("/chat", (req, res) => {
  res.json({
    message: "This endpoint requires a POST request, not GET",
    usage: {
      method: "POST",
      url: "/chat",
      headers: {
        "Content-Type": "application/json"
      },
      body: {
        message: "Your message here"
      }
    },
    example: {
      curl: 'curl -X POST http://localhost:3000/chat -H "Content-Type: application/json" -d "{\\"message\\":\\"Bonjour\\"}"',
      powershell: 'Invoke-RestMethod -Uri http://localhost:3000/chat -Method POST -ContentType "application/json" -Body \'{"message":"Bonjour"}\'',
      javascript: `fetch('http://localhost:3000/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: 'Bonjour' })
})`
    },
    note: "Open test.html in your browser for an interactive test interface"
  });
});

// Chat endpoint - POST
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ 
        error: "Message is required" 
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({ 
        error: "OpenAI API key is not configured" 
      });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: message }
      ],
      temperature: 0.7,
      response_format: { type: "json_object" }
    });

    const aiResponse = completion.choices[0].message.content;
    
    // Parse the JSON response
    let parsedResponse;
    try {
      parsedResponse = JSON.parse(aiResponse);
    } catch (parseError) {
      // Fallback if JSON parsing fails
      parsedResponse = {
        response: aiResponse,
        context: "General conversation"
      };
    }

    // Ensure response has the required fields
    if (!parsedResponse.response) {
      parsedResponse.response = aiResponse;
    }
    if (!parsedResponse.context) {
      parsedResponse.context = "General conversation";
    }

    // Add token usage information
    parsedResponse.tokens = {
      prompt_tokens: completion.usage.prompt_tokens,
      completion_tokens: completion.usage.completion_tokens,
      total_tokens: completion.usage.total_tokens
    };

    res.json(parsedResponse);
  } catch (error) {
    logger.error("Error in /chat endpoint:", error);
    res.status(500).json({ 
      error: "An error occurred while processing your request",
      details: error.message 
    });
  }
});

// Serve chat page
app.get("/", (req, res) => {
  res.sendFile(process.cwd() + '/public/index.html');
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Socket.io connection handling
io.on("connection", (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);
  
  // Initialize conversation history for this socket
  if (!conversationHistory.has(socket.id)) {
    conversationHistory.set(socket.id, []);
  }

  // Send conversation history to client on connection
  socket.emit("history", conversationHistory.get(socket.id));

  socket.on("message", async (data) => {
    try {
      const { message } = data;

      if (!message) {
        socket.emit("error", { error: "Message is required" });
        return;
      }

      if (!process.env.OPENAI_API_KEY) {
        socket.emit("error", { error: "OpenAI API key is not configured" });
        return;
      }

      // Get conversation history for this socket
      const history = conversationHistory.get(socket.id) || [];
      
      // Add user message to history
      history.push({ role: "user", content: message });

      // Send typing indicator
      socket.emit("typing", true);

      // Build messages array with system prompt and full history
      const messages = [
        { role: "system", content: SYSTEM_PROMPT },
        ...history
      ];

      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: messages,
        temperature: 0.7,
        response_format: { type: "json_object" }
      });

      const aiResponse = completion.choices[0].message.content;
      
      // Parse the JSON response
      let parsedResponse;
      try {
        parsedResponse = JSON.parse(aiResponse);
      } catch (parseError) {
        parsedResponse = {
          response: aiResponse,
          context: "General conversation"
        };
      }

      // Ensure response has the required fields
      if (!parsedResponse.response) {
        parsedResponse.response = aiResponse;
      }
      if (!parsedResponse.context) {
        parsedResponse.context = "General conversation";
      }

      // Add token usage information
      parsedResponse.tokens = {
        prompt_tokens: completion.usage.prompt_tokens,
        completion_tokens: completion.usage.completion_tokens,
        total_tokens: completion.usage.total_tokens
      };

      // Add assistant response to history
      history.push({ role: "assistant", content: parsedResponse.response });
      
      // Update conversation history
      conversationHistory.set(socket.id, history);

      // Stop typing indicator
      socket.emit("typing", false);

      // Send response
      socket.emit("response", parsedResponse);
    } catch (error) {
      logger.error("Error in socket message handler:", error);
      socket.emit("typing", false);
      socket.emit("error", { 
        error: "An error occurred while processing your request",
        details: error.message 
      });
    }
  });

  socket.on("clear_history", () => {
    conversationHistory.set(socket.id, []);
    socket.emit("history_cleared");
  });

  socket.on("disconnect", () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
    // Optionally clear history on disconnect
    // conversationHistory.delete(socket.id);
  });
});

// Start server
httpServer.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
  console.log(`📡 Chat endpoint: http://localhost:${port}/chat`);
  console.log(`🔌 Socket.io ready for connections`);
  
  if (!process.env.OPENAI_API_KEY) {
    logger.warn('⚠️  WARNING: OPENAI_API_KEY is not set in .env file');
    logger.warn('   Create a .env file with: OPENAI_API_KEY=your_key_here');
  } else {
    logger.info('✅ OpenAI API key configured');
  }
});

// Express error-handling middleware (last middleware)
app.use((err, req, res, next) => {
  logger.error('Unhandled error caught by middleware:', err);
  res.status(500).json({ error: 'Internal server error', details: err.message });
});

