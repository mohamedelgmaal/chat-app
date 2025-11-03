"use client"

import { useState } from "react"
import ChatList from "@/components/chat-list"
import ChatWindow from "@/components/chat-window"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState<string | null>("1")

  return (
    <div className="flex h-screen bg-background flex-col">
      {/* Back Navigation */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm px-4 py-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>
      </div>

      {/* Chat Interface */}
      <div className="flex flex-1 overflow-hidden">
        {/* Chat List Sidebar */}
        <ChatList selectedChat={selectedChat} onSelectChat={setSelectedChat} />

        {/* Chat Window */}
        {selectedChat ? (
          <ChatWindow chatId={selectedChat} />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-muted/30">
            <div className="text-center">
              <p className="text-muted-foreground text-lg">Select a conversation to start</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
