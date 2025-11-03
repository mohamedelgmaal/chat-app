"use client"

interface Message {
  id: string
  sender: "user" | "other"
  content: string
  timestamp: string
  avatar?: string
}

interface MessageBubbleProps {
  message: Message
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.sender === "user"

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} gap-2`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center text-sm flex-shrink-0">
          {message.avatar}
        </div>
      )}

      <div className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`max-w-xs px-4 py-2 rounded-2xl ${
            isUser ? "bg-primary text-primary-foreground rounded-br-none" : "bg-muted text-foreground rounded-bl-none"
          }`}
        >
          <p className="text-sm break-words">{message.content}</p>
        </div>
        <span className="text-xs text-muted-foreground mt-1">{message.timestamp}</span>
      </div>
    </div>
  )
}
