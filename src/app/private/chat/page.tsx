"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ref, push, onValue, query, limitToLast } from "firebase/database";
import { rtdb, ensureAnonymousAuth } from "@/lib/firebase";
import { getChatDisplayName, setChatDisplayName } from "@/lib/auth";
import { Send, User, Settings } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: number;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [showNamePrompt, setShowNamePrompt] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const name = getChatDisplayName();
    if (name) {
      setDisplayName(name);
    } else {
      setShowNamePrompt(true);
    }
  }, []);

  useEffect(() => {
    if (!displayName) return;

    const init = async () => {
      await ensureAnonymousAuth();
      const messagesRef = query(ref(rtdb, "messages"), limitToLast(100));
      const unsubscribe = onValue(messagesRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const msgs = Object.entries(data).map(([id, val]: [string, any]) => ({
            id,
            sender: val.sender,
            text: val.text,
            timestamp: val.timestamp,
          }));
          setMessages(msgs.sort((a, b) => a.timestamp - b.timestamp));
        }
      });
      return () => unsubscribe();
    };

    init();
  }, [displayName]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !displayName) return;
    try {
      await push(ref(rtdb, "messages"), {
        sender: displayName,
        text: input.trim(),
        timestamp: Date.now(),
      });
      setInput("");
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  };

  const handleSetName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    const name = nameInput.trim();
    setChatDisplayName(name);
    setDisplayName(name);
    setShowNamePrompt(false);
    setNameInput("");
  };

  // Name prompt
  if (showNamePrompt || !displayName) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md p-8 rounded-2xl bg-background-mid border border-border">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-text-primary text-center mb-2">What&apos;s your name?</h2>
          <p className="text-text-secondary text-center mb-6">This will be shown with your messages.</p>
          <form onSubmit={handleSetName} className="space-y-4">
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Your display name"
              className="w-full px-4 py-3 rounded-lg bg-background-deep border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
              autoFocus
            />
            <button type="submit" disabled={!nameInput.trim()} className="w-full px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 disabled:opacity-50 transition-all">
              Start Chatting
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Chat header */}
      <div className="sticky top-16 z-10 bg-background-mid/90 backdrop-blur border-b border-border px-4 py-3">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <h1 className="text-lg font-bold text-text-primary">Family Chat</h1>
          <button
            onClick={() => { setShowNamePrompt(true); setNameInput(displayName || ""); }}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary text-sm transition-colors"
          >
            <Settings className="h-4 w-4" />
            {displayName}
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-16">
              <p className="text-text-secondary">No messages yet. Say hello!</p>
            </div>
          )}
          {messages.map((msg) => {
            const isMe = msg.sender === displayName;
            return (
              <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${isMe ? "bg-primary text-primary-foreground rounded-br-md" : "bg-background-mid border border-border rounded-bl-md"}`}>
                  {!isMe && <p className="text-xs font-medium text-secondary mb-1">{msg.sender}</p>}
                  <p className={`text-sm ${isMe ? "" : "text-text-primary"}`}>{msg.text}</p>
                  <p className={`text-[10px] mt-1 ${isMe ? "text-primary-foreground/60" : "text-text-muted"}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="sticky bottom-0 bg-background-deep border-t border-border px-4 py-3">
        <form onSubmit={handleSend} className="mx-auto max-w-3xl flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 rounded-xl bg-background-mid border border-border text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button type="submit" disabled={!input.trim()} className="px-4 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 transition-all">
            <Send className="h-5 w-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
