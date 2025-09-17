import { useState, useRef, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { Send, Bot, User, Mic, Paperclip } from 'lucide-react'

const Chat = () => {
  const { chatMessages, addChatMessage, properties, tenants, maintenanceTickets } = useApp()
  const [inputMessage, setInputMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages])

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!inputMessage.trim()) return

    // Add user message
    const userMessage = {
      senderId: 'user',
      content: inputMessage
    }
    addChatMessage(userMessage)
    setInputMessage('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage.toLowerCase())
      addChatMessage({
        senderId: 'ai',
        content: aiResponse
      })
      setIsTyping(false)
    }, 1000)
  }

  const generateAIResponse = (message) => {
    // Simple rule-based responses for demo
    if (message.includes('rent') || message.includes('payment')) {
      return `I can help you with rent-related queries. Currently, you have ${tenants.length} tenants. Would you like me to check payment status or send rent reminders?`
    }
    
    if (message.includes('maintenance') || message.includes('repair')) {
      const openTickets = maintenanceTickets.filter(t => t.status === 'open').length
      return `You have ${openTickets} open maintenance tickets. The most urgent ones are prioritized as "high". Would you like me to show you the details or create a new ticket?`
    }
    
    if (message.includes('property') || message.includes('properties')) {
      return `You're managing ${properties.length} properties with a total of ${properties.reduce((sum, p) => sum + p.unitCount, 0)} units. Your average occupancy rate is looking good! Need help with property analytics?`
    }
    
    if (message.includes('tenant') || message.includes('tenants')) {
      const renewals = tenants.filter(tenant => {
        const daysUntilEnd = Math.ceil((new Date(tenant.leaseEnd) - new Date()) / (1000 * 60 * 60 * 24))
        return daysUntilEnd <= 60 && daysUntilEnd > 0
      }).length
      return `You have ${tenants.length} active tenants. ${renewals} leases are up for renewal in the next 60 days. Would you like me to help with lease renewal communications?`
    }
    
    if (message.includes('help') || message.includes('what can you do')) {
      return `I'm your RentPilot AI assistant! I can help you with:
      
• 📊 Property analytics and insights
• 💰 Rent collection and payment tracking
• 🔧 Maintenance ticket management
• 📝 Lease renewal reminders
• 👥 Tenant communication
• 📈 Revenue optimization suggestions

What would you like assistance with today?`
    }
    
    // Default response
    return `I understand you're asking about "${message}". As your property management AI assistant, I can help with rent collection, maintenance coordination, tenant communication, and property analytics. What specific task would you like help with?`
  }

  const quickActions = [
    'Show property analytics',
    'Check rent payments',
    'Review maintenance tickets',
    'Lease renewals due'
  ]

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-text-primary">AI Assistant</h1>
        <p className="text-text-secondary">Your intelligent property management companion</p>
      </div>

      {/* Chat Container */}
      <div className="card h-[600px] flex flex-col">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {chatMessages.map((message) => (
            <div
              key={message.messageId}
              className={`flex ${message.senderId === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${
                message.senderId === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.senderId === 'user' ? 'bg-primary' : 'bg-accent'
                }`}>
                  {message.senderId === 'user' ? (
                    <User className="h-4 w-4 text-white" />
                  ) : (
                    <Bot className="h-4 w-4 text-white" />
                  )}
                </div>
                <div className={`px-4 py-2 rounded-lg ${
                  message.senderId === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-text-primary'
                }`}>
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className="text-xs mt-1 opacity-70">
                    {new Date(message.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
          
          {/* Typing indicator */}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-3 max-w-xs lg:max-w-md">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                  <Bot className="h-4 w-4 text-white" />
                </div>
                <div className="px-4 py-2 rounded-lg bg-gray-100">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="border-t border-gray-200 p-4">
          <div className="flex flex-wrap gap-2 mb-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => setInputMessage(action)}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full text-text-secondary hover:text-text-primary transition-colors"
              >
                {action}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="flex space-x-2">
            <button
              type="button"
              className="p-2 text-text-secondary hover:text-text-primary"
            >
              <Paperclip className="h-5 w-5" />
            </button>
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask me anything about your properties..."
              className="flex-1 input"
              disabled={isTyping}
            />
            <button
              type="button"
              className="p-2 text-text-secondary hover:text-text-primary"
            >
              <Mic className="h-5 w-5" />
            </button>
            <button
              type="submit"
              disabled={!inputMessage.trim() || isTyping}
              className="btn-primary p-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {/* AI Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <Bot className="h-12 w-12 text-accent mx-auto mb-4" />
          <h3 className="font-semibold text-text-primary mb-2">Smart Communication</h3>
          <p className="text-sm text-text-secondary">Multi-language support for tenant interactions</p>
        </div>
        <div className="card text-center">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold">AI</span>
          </div>
          <h3 className="font-semibold text-text-primary mb-2">Predictive Insights</h3>
          <p className="text-sm text-text-secondary">Maintenance alerts and revenue optimization</p>
        </div>
        <div className="card text-center">
          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold">24/7</span>
          </div>
          <h3 className="font-semibold text-text-primary mb-2">Always Available</h3>
          <p className="text-sm text-text-secondary">Round-the-clock assistance for urgent matters</p>
        </div>
      </div>
    </div>
  )
}

export default Chat