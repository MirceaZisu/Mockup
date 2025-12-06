"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import type { Message } from "@/lib/types"

interface MessagingPanelProps {
  recipientId: string
  recipientName: string
  recipientRole: "company" | "applicant"
}

export function MessagingPanel({ recipientId, recipientName, recipientRole }: MessagingPanelProps) {
  const { user } = useAuth()
  const { messages, addMessage, getConversation } = useData()
  const [messageText, setMessageText] = useState("")
  const [conversation, setConversation] = useState<Message[]>([])

  useEffect(() => {
    if (user) {
      const conv = getConversation(user.id, recipientId)
      setConversation(conv.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()))
    }
  }, [messages, user, recipientId, getConversation])

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!messageText.trim() || !user) return

    const newMessage: Message = {
      id: `message_${Date.now()}`,
      senderId: user.id,
      senderRole: user.role,
      recipientId,
      recipientRole,
      content: messageText,
      createdAt: new Date(),
    }

    addMessage(newMessage)
    setMessageText("")
  }

  return (
    <div className="flex flex-col h-full bg-card border border-border rounded-lg">
      <div className="border-b border-border p-4">
        <h3 className="font-bold text-foreground">{recipientName}</h3>
        <p className="text-xs text-muted-foreground capitalize">{recipientRole}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {conversation.length === 0 ? (
          <div className="text-center text-muted-foreground text-sm py-8">No messages yet. Start the conversation!</div>
        ) : (
          conversation.map((msg) => (
            <div key={msg.id} className={`flex ${msg.senderId === user?.id ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.senderId === user?.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                <p className="text-xs opacity-70 mt-1">{new Date(msg.createdAt).toLocaleTimeString()}</p>
              </div>
            </div>
          ))
        )}
      </div>

      <form onSubmit={handleSendMessage} className="border-t border-border p-4 flex gap-2">
        <input
          type="text"
          value={messageText}
          onChange={(e) => setMessageText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-3 py-2 border border-input rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  )
}
