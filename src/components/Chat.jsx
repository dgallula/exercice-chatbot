import React, { useState, useEffect, useRef } from 'react'
import io from 'socket.io-client'
import './Chat.css'

const Chat = () => {
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [totalTokens, setTotalTokens] = useState(0)
  const socketRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    // Connect to Socket.io server
    socketRef.current = io('http://localhost:3000')

    socketRef.current.on('connect', () => {
      console.log('Connected to server')
      setIsConnected(true)
    })

    socketRef.current.on('disconnect', () => {
      console.log('Disconnected from server')
      setIsConnected(false)
    })

    socketRef.current.on('response', (data) => {
      setIsTyping(false)
      const newMessage = {
        id: Date.now(),
        type: 'bot',
        text: data.response,
        context: data.context,
        tokens: data.tokens
      }
      setMessages(prev => [...prev, newMessage])
      if (data.tokens) {
        setTotalTokens(prev => prev + data.tokens.total_tokens)
      }
    })

    socketRef.current.on('typing', (typing) => {
      setIsTyping(typing)
    })

    socketRef.current.on('error', (error) => {
      setIsTyping(false)
      const errorMessage = {
        id: Date.now(),
        type: 'error',
        text: error.error || 'An error occurred'
      }
      setMessages(prev => [...prev, errorMessage])
    })

    return () => {
      socketRef.current.disconnect()
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = (e) => {
    e.preventDefault()
    if (!inputMessage.trim() || !isConnected) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: inputMessage
    }

    setMessages(prev => [...prev, userMessage])
    socketRef.current.emit('message', { message: inputMessage })
    setInputMessage('')
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>🤖 Chatbot</h1>
        <div className="connection-status">
          <span className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}></span>
          <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.type}`}>
            <div className="message-content">
              <p>{message.text}</p>
              {message.context && (
                <small className="context">Context: {message.context}</small>
              )}
              {message.tokens && (
                <div className="tokens-info">
                  <strong>📊 Tokens:</strong> {message.tokens.total_tokens} 
                  <span className="token-details">
                    (Prompt: {message.tokens.prompt_tokens}, 
                    Completion: {message.tokens.completion_tokens})
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="message bot typing">
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-footer">
        <div className="tokens-summary">
          Total tokens used: <strong>{totalTokens}</strong>
        </div>
        <form onSubmit={sendMessage} className="chat-input-form">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message here..."
            disabled={!isConnected}
            className="chat-input"
          />
          <button 
            type="submit" 
            disabled={!isConnected || !inputMessage.trim()}
            className="send-button"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  )
}

export default Chat

