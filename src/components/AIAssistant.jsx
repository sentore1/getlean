import React, { useState, useEffect, useRef } from 'react'
import { MessageCircle, X, Send, Loader2 } from 'lucide-react'
import { getChatResponse } from '../lib/groq'
import { saveChatMessage, getChatHistory, getCurrentUser } from '../lib/supabase'

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Welcome to LuxeFit AI! I\'m your personal wellness assistant. How can I help you achieve your goals today?'
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen) {
      loadChatHistory()
    }
  }, [isOpen])

  const loadChatHistory = async () => {
    try {
      const user = await getCurrentUser()
      if (user) {
        const { data } = await getChatHistory(user.id)
        if (data && data.length > 0) {
          const historyMessages = data.flatMap(msg => [
            { role: 'user', content: msg.message },
            { role: 'assistant', content: msg.response }
          ])
          setMessages([messages[0], ...historyMessages])
        }
      }
    } catch (error) {
      console.error('Error loading chat history:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput('')
    setMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsLoading(true)

    try {
      const response = await getChatResponse(userMessage)
      setMessages(prev => [...prev, { role: 'assistant', content: response }])

      const user = await getCurrentUser()
      if (user) {
        await saveChatMessage(user.id, userMessage, response)
      }
    } catch (error) {
      console.error('Error getting response:', error)
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'I apologize, but I encountered an error. Please try again.' 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-luxury-dark text-white rounded-full shadow-2xl hover:bg-luxury-brown transition-all duration-300 flex items-center justify-center group"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 z-50 w-96 h-[600px] luxury-card overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-luxury-dark text-white p-6">
            <h3 className="font-serif text-xl mb-1">LuxeFit AI Assistant</h3>
            <p className="text-sm text-gray-300">Powered by Groq AI</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-luxury-dark text-white'
                      : 'bg-white text-gray-800 shadow-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-4 rounded-2xl shadow-md">
                  <Loader2 className="w-5 h-5 animate-spin text-luxury-gold" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about workouts, nutrition, wellness..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-luxury-gold text-sm"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="w-12 h-12 bg-luxury-dark text-white rounded-full hover:bg-luxury-brown transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}

export default AIAssistant
