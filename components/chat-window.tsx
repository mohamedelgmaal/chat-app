"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Phone, Video, Info } from "lucide-react"
import MessageBubble from "./message-bubble"

interface Message {
  id: string
  sender: "user" | "other"
  content: string
  timestamp: string
  avatar?: string
}

const chatData: Record<string, { name: string; avatar: string; messages: Message[] }> = {
  "1": {
    name: "Creative Director",
    avatar: "👨‍🎨",
    messages: [
      {
        id: "1",
        sender: "other",
        content: "Hey! Are you here?",
        timestamp: "1:53 PM",
        avatar: "👨‍🎨",
      },
      {
        id: "2",
        sender: "user",
        content: "Yeah, I'm here! What's up?",
        timestamp: "1:53 PM",
      },
      {
        id: "3",
        sender: "other",
        content: "Great work on the slides! Love it! Just one more thing...",
        timestamp: "1:53 PM",
        avatar: "👨‍🎨",
      },
      {
        id: "4",
        sender: "user",
        content: "Thanks! What do you need?",
        timestamp: "1:54 PM",
      },
      {
        id: "5",
        sender: "other",
        content: "Can we add more animations to the transitions?",
        timestamp: "1:54 PM",
        avatar: "👨‍🎨",
      },
    ],
  },
  "2": {
    name: "Design Team",
    avatar: "👥",
    messages: [
      {
        id: "1",
        sender: "other",
        content: "Meeting at 3 PM today",
        timestamp: "1:30 PM",
        avatar: "👥",
      },
      {
        id: "2",
        sender: "user",
        content: "Got it, I'll be there",
        timestamp: "1:31 PM",
      },
    ],
  },
  "3": {
    name: "Sarah Johnson",
    avatar: "👩‍💼",
    messages: [
      {
        id: "1",
        sender: "other",
        content: "Thanks for the feedback!",
        timestamp: "12:15 PM",
        avatar: "👩‍💼",
      },
    ],
  },
  "4": {
    name: "Project Updates",
    avatar: "📋",
    messages: [
      {
        id: "1",
        sender: "other",
        content: "New milestone reached",
        timestamp: "11:00 AM",
        avatar: "📋",
      },
    ],
  },
  "5": {
    name: "Alex Chen",
    avatar: "👨‍💻",
    messages: [
      {
        id: "1",
        sender: "other",
        content: "Let's sync tomorrow",
        timestamp: "Yesterday",
        avatar: "👨‍💻",
      },
    ],
  },
}

interface ChatWindowProps {
  chatId: string
}

export default function ChatWindow({ chatId }: ChatWindowProps) {
  const chat = chatData[chatId]
  const [messages, setMessages] = useState<Message[]>(chat.messages)
  const [inputValue, setInputValue] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage: Message = {
        id: String(messages.length + 1),
        sender: "user",
        content: inputValue,
        timestamp: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages([...messages, newMessage])
      setInputValue("")
    }
  }

  return (
    <div className="flex-1 flex flex-col bg-background h-screen">
      {/* Header */}
      <div className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-lg">
            {chat.avatar}
          </div>
          <div>
            <h2 className="font-semibold text-foreground">{chat.name}</h2>
            <p className="text-xs text-muted-foreground">Active now</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Phone size={20} className="text-primary" />
          </button>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Video size={20} className="text-primary" />
          </button>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Info size={20} className="text-primary" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-card border-t border-border px-6 py-4">
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Enter Message"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            className="flex-1 px-4 py-3 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            onClick={handleSendMessage}
            className="p-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}
