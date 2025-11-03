"use client"

interface Chat {
  id: string
  name: string
  avatar: string
  lastMessage: string
  timestamp: string
  unread: boolean
}

interface ChatListItemProps {
  chat: Chat
  isSelected: boolean
  onSelect: () => void
}

export default function ChatListItem({ chat, isSelected, onSelect }: ChatListItemProps) {
  return (
    <button
      onClick={onSelect}
      className={`w-full px-4 py-3 border-b border-border transition-all hover:bg-muted/50 ${
        isSelected ? "bg-primary/10 border-l-4 border-l-primary" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-xl flex-shrink-0">
          {chat.avatar}
        </div>

        {/* Chat Info */}
        <div className="flex-1 min-w-0 text-left">
          <div className="flex items-center justify-between gap-2">
            <h3 className={`font-semibold truncate ${chat.unread ? "text-foreground font-bold" : "text-foreground"}`}>
              {chat.name}
            </h3>
            <span className="text-xs text-muted-foreground flex-shrink-0">{chat.timestamp}</span>
          </div>
          <p className={`text-sm truncate ${chat.unread ? "text-foreground font-medium" : "text-muted-foreground"}`}>
            {chat.lastMessage}
          </p>
        </div>

        {/* Unread Badge */}
        {chat.unread && <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>}
      </div>
    </button>
  )
}
