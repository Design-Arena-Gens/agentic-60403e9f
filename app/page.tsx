'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Calendar, FileText, Mail, DollarSign, Users, BarChart3, ClipboardList, Briefcase } from 'lucide-react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface Tool {
  name: string
  icon: any
  description: string
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I\'m your Company Operations AI Agent. I can help you with:\n\n• Schedule Management & Calendar\n• Email & Communication\n• Document Creation & Management\n• Financial Operations & Budgeting\n• Team Management & HR\n• Task & Project Tracking\n• Data Analysis & Reporting\n\nHow can I assist you today?',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const tools: Tool[] = [
    { name: 'Calendar', icon: Calendar, description: 'Schedule meetings' },
    { name: 'Documents', icon: FileText, description: 'Create & manage docs' },
    { name: 'Email', icon: Mail, description: 'Draft emails' },
    { name: 'Finance', icon: DollarSign, description: 'Budget & expenses' },
    { name: 'Team', icon: Users, description: 'HR & team management' },
    { name: 'Analytics', icon: BarChart3, description: 'Reports & insights' },
    { name: 'Tasks', icon: ClipboardList, description: 'Track tasks' },
    { name: 'Projects', icon: Briefcase, description: 'Manage projects' },
  ]

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const processMessage = async (userMessage: string): Promise<string> => {
    const lowerMessage = userMessage.toLowerCase()

    // Calendar & Scheduling
    if (lowerMessage.includes('schedule') || lowerMessage.includes('meeting') || lowerMessage.includes('calendar')) {
      return `I can help you schedule that! Here's what I can do:

📅 **Meeting Scheduling**
- Check team availability
- Send calendar invites
- Set up recurring meetings
- Add meeting rooms/resources

For example:
- "Schedule a team standup every Monday at 9 AM"
- "Find a time for a client meeting next week"
- "Block my calendar for focus time tomorrow afternoon"

What would you like me to schedule?`
    }

    // Email & Communication
    if (lowerMessage.includes('email') || lowerMessage.includes('message') || lowerMessage.includes('send')) {
      return `I can help with email and communication:

📧 **Email Management**
- Draft professional emails
- Schedule email sends
- Create email templates
- Manage mailing lists
- Set up auto-responses

Example requests:
- "Draft an email to the sales team about Q1 targets"
- "Create a welcome email template for new clients"
- "Schedule a follow-up email for next Monday"

What email task can I help you with?`
    }

    // Documents
    if (lowerMessage.includes('document') || lowerMessage.includes('report') || lowerMessage.includes('write') || lowerMessage.includes('create')) {
      return `I can assist with document creation and management:

📄 **Document Services**
- Create reports, proposals, and presentations
- Generate meeting minutes
- Draft policies and procedures
- Format and organize documents
- Create templates

Examples:
- "Create a monthly sales report template"
- "Draft a project proposal for the new initiative"
- "Generate meeting minutes from today's standup"

What document do you need?`
    }

    // Finance
    if (lowerMessage.includes('budget') || lowerMessage.includes('expense') || lowerMessage.includes('finance') || lowerMessage.includes('invoice')) {
      return `I can help manage financial operations:

💰 **Financial Tools**
- Track expenses and budgets
- Generate invoices
- Create financial reports
- Monitor spending patterns
- Budget forecasting

Use cases:
- "Create an expense report for this month"
- "Generate an invoice for Project X"
- "Show me budget vs actual for Q1"
- "Track team expenses"

What financial task can I help with?`
    }

    // Team & HR
    if (lowerMessage.includes('team') || lowerMessage.includes('employee') || lowerMessage.includes('hr') || lowerMessage.includes('hire')) {
      return `I can assist with team and HR management:

👥 **Team Management**
- Track employee information
- Manage onboarding/offboarding
- Performance reviews
- Time-off requests
- Team directory

Examples:
- "Create an onboarding checklist for new hires"
- "Schedule performance reviews for Q2"
- "Track team vacation days"
- "Generate org chart"

How can I help with team management?`
    }

    // Analytics & Reporting
    if (lowerMessage.includes('analytic') || lowerMessage.includes('data') || lowerMessage.includes('insight') || lowerMessage.includes('metric')) {
      return `I can provide analytics and insights:

📊 **Analytics & Reporting**
- Generate business reports
- Track KPIs and metrics
- Data visualization
- Trend analysis
- Custom dashboards

Available reports:
- Sales performance
- Team productivity
- Financial summaries
- Project status
- Customer analytics

What insights do you need?`
    }

    // Tasks & Projects
    if (lowerMessage.includes('task') || lowerMessage.includes('project') || lowerMessage.includes('todo') || lowerMessage.includes('deadline')) {
      return `I can help manage tasks and projects:

✅ **Task & Project Management**
- Create and assign tasks
- Track project progress
- Set deadlines and reminders
- Manage dependencies
- Generate status reports

Examples:
- "Create a task list for the website redesign"
- "Show me all overdue tasks"
- "Generate a project status report"
- "Assign tasks to team members"

What would you like to track?`
    }

    // General help
    if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
      return `I'm your AI assistant for company operations! Here are my core capabilities:

🗓️ **Calendar & Scheduling** - Manage meetings and appointments
📧 **Email & Communication** - Draft and send messages
📄 **Documents** - Create reports, proposals, and docs
💰 **Finance** - Budgets, expenses, and invoices
👥 **Team Management** - HR and employee operations
📊 **Analytics** - Reports and business insights
✅ **Tasks & Projects** - Track work and deadlines
🤖 **Automation** - Automate repetitive tasks

Try asking me something specific like:
- "Schedule a team meeting for tomorrow"
- "Create a monthly budget report"
- "Draft an email to the client"
- "Show me this week's tasks"

What would you like to do?`
    }

    // Default intelligent response
    return `I understand you're asking about: "${userMessage}"

I can help you with that! Here are some ways I can assist:

1. **Automate the task** - I can handle this automatically
2. **Create a template** - Set up a reusable workflow
3. **Generate content** - Draft documents, emails, or reports
4. **Provide insights** - Analyze data and show trends
5. **Schedule & remind** - Set up recurring tasks

Could you provide a bit more detail about what you'd like me to do? For example:
- What's the specific outcome you need?
- Who needs to be involved?
- When does this need to be completed?
- Are there any specific requirements or constraints?

I'm here to make your operations smoother!`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await processMessage(userMessage.content)

      const assistantMessage: Message = {
        role: 'assistant',
        content: response,
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      const errorMessage: Message = {
        role: 'assistant',
        content: 'I apologize, but I encountered an error processing your request. Please try again.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleToolClick = (tool: Tool) => {
    const toolMessages: Record<string, string> = {
      'Calendar': 'Show me calendar management options',
      'Documents': 'Help me create a document',
      'Email': 'I need help with email',
      'Finance': 'Show me financial management tools',
      'Team': 'Help me with team management',
      'Analytics': 'Show me analytics and reports',
      'Tasks': 'Help me manage tasks',
      'Projects': 'I need help with project management',
    }

    setInput(toolMessages[tool.name] || `Help me with ${tool.name}`)
  }

  return (
    <main className="flex min-h-screen flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="bg-black/30 backdrop-blur-lg border-b border-white/10 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Company Operations AI</h1>
              <p className="text-xs text-gray-400">Your intelligent business assistant</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-300">Online</span>
          </div>
        </div>
      </header>

      {/* Tools Bar */}
      <div className="bg-black/20 backdrop-blur-sm border-b border-white/10 p-4 overflow-x-auto">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3">
            {tools.map((tool) => {
              const Icon = tool.icon
              return (
                <button
                  key={tool.name}
                  onClick={() => handleToolClick(tool)}
                  className="flex-shrink-0 flex flex-col items-center gap-1 p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-all hover:scale-105 group"
                >
                  <Icon className="w-5 h-5 text-purple-400 group-hover:text-purple-300" />
                  <span className="text-xs text-gray-300 whitespace-nowrap">{tool.name}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                message.role === 'user'
                  ? 'bg-gradient-to-br from-blue-500 to-cyan-500'
                  : 'bg-gradient-to-br from-purple-500 to-pink-500'
              }`}>
                {message.role === 'user' ? (
                  <User className="w-5 h-5 text-white" />
                ) : (
                  <Bot className="w-5 h-5 text-white" />
                )}
              </div>
              <div className={`flex-1 max-w-[80%] ${message.role === 'user' ? 'flex justify-end' : ''}`}>
                <div className={`rounded-lg p-4 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-blue-600 to-cyan-600 text-white'
                    : 'bg-black/40 backdrop-blur-sm border border-white/10 text-gray-100'
                }`}>
                  <div className="whitespace-pre-wrap break-words">{message.content}</div>
                  <div className={`text-xs mt-2 ${
                    message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-lg p-4">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-black/30 backdrop-blur-lg border-t border-white/10 p-4">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about company operations..."
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-600 text-white rounded-lg px-6 py-3 font-medium transition-all hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </form>
          <p className="text-xs text-gray-500 mt-2 text-center">
            AI-powered assistant for scheduling, documents, finance, team management, and more
          </p>
        </div>
      </div>
    </main>
  )
}
