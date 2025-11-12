# Chat Interface Guide

## 🚀 Quick Start

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```

3. **Open your browser**:
   - Go to: http://localhost:3000
   - You'll see the chat interface directly!

## ✨ Features

- ✅ **Real-time chat** with Socket.io
- ✅ **Conversation history** - The chatbot remembers the entire conversation
- ✅ **Token tracking** - See tokens used per message and total
- ✅ **Connection status** - Visual indicator of server connection
- ✅ **Typing indicator** - Shows when the bot is thinking
- ✅ **Clear history** - Button to reset the conversation
- ✅ **Modern UI** - Beautiful, responsive design

## 💬 How It Works

1. The chat interface loads automatically when you open localhost:3000
2. Type a message and press Enter or click Send
3. The chatbot responds using OpenAI GPT-4o-mini
4. The conversation history is maintained throughout the session
5. Each message shows token usage information
6. The total token count is displayed at the bottom

## 🔧 Troubleshooting

### Port 3000 already in use
If you get "EADDRINUSE" error:
- Close other applications using port 3000
- Or change the port in `.env` file: `PORT=3001`

### Chat not connecting
- Make sure the server is running (`npm start`)
- Check that your OpenAI API key is set in `.env`
- Refresh the browser page

### No responses
- Verify your OpenAI API key is valid
- Check the server console for error messages
- Ensure you have credits in your OpenAI account

