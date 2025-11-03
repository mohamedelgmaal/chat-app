"use client"

import { useState } from "react"
import { Search, Plus } from "lucide-react"
import ChatListItem from "./chat-list-item"

interface Chat {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: string
  unread: boolean
}

const chats: Chat[] = [
  {
    id: "1",
    name: "Creative Director",
    avatar: "👨‍🎨",
    lastMessage: "Great work on the slides! Love it!",
    timestamp: "2:45 PM",
    unread: true,
  },
  {
    id: "2",
    name: "Design Team",
    avatar: "👥",
    lastMessage: "Meeting at 3 PM today",
    timestamp: "1:30 PM",
    unread: false,
  },
  {
    id: "3",
    name: "Sarah Johnson",
    avatar: "👩‍💼",
    lastMessage: "Thanks for the feedback!",
    timestamp: "12:15 PM",
    unread: false,
  },
  {
    id: "4",
    name: "Project Updates",
    avatar: "📋",
    lastMessage: "New milestone reached",
    timestamp: "11:00 AM",
    unread: false,
  },
  {
    id: "5",
    name: "Alex Chen",
    avatar: "👨‍💻",
    lastMessage: "Let's sync tomorrow",
    timestamp: "Yesterday",
    unread: false,
  },
]

interface ChatListProps {
  selectedChat: string | null
  onSelectChat: (chatId: string) => void
}

export default function ChatList({ selectedChat, onSelectChat }: ChatListProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredChats = chats.filter((chat) => chat.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="w-full md:w-80 bg-card border-r border-border flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-foreground">Messages</h1>
          <button className="p-2 hover:bg-muted rounded-lg transition-colors">
            <Plus size={20} className="text-primary" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-muted border border-border rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.map((chat) => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            isSelected={selectedChat === chat.id}
            onSelect={() => onSelectChat(chat.id)}
          />
        ))}
      </div>
    </div>
  )
}
