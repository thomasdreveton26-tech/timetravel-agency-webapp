"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Loader2 } from "lucide-react"

interface Message {
  role: "user" | "assistant"
  content: string
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Ask me about our time travel experiences...",
}

const QUICK_REPLIES = [
  "Tell me about Paris 1889",
  "Is it safe?",
  "How do I book?",
]

function getResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes("paris") || lower.includes("1889") || lower.includes("eiffel") || lower.includes("belle")) {
    return "Paris 1889 is one of our signature journeys. You'll witness the inauguration of the Eiffel Tower at the Universal Exhibition, surrounded by Belle Epoque elegance. A 6-day immersion starting at \u20AC48,000 per traveler."
  }
  if (lower.includes("cretaceous") || lower.includes("dinosaur") || lower.includes("prehistoric") || lower.includes("-65")) {
    return "Our Cretaceous expedition takes you 65 million years into the past for a secured scientific expedition. Observe dinosaurs in their natural habitat and experience prehistoric wildlife like never before. A 5-day journey from \u20AC95,000."
  }
  if (lower.includes("florence") || lower.includes("renaissance") || lower.includes("1504") || lower.includes("michelangelo")) {
    return "Florence 1504 places you at the heart of the Renaissance. Walk the streets where Michelangelo sculpted David, witness the artistic revolution, and immerse yourself in the humanist movement. A 7-day experience starting at \u20AC62,000."
  }
  if (lower.includes("safe") || lower.includes("risk") || lower.includes("danger")) {
    return "Safety is our highest priority. Our proprietary chrono-shielding technology ensures complete temporal isolation. You observe history without any risk of altering it. Every journey is certified by the Temporal Ethics Board and supervised by trained quantum navigators."
  }
  if (lower.includes("book") || lower.includes("reserve") || lower.includes("how")) {
    return "To begin your journey, scroll down to our booking section or take the personalization quiz to find your ideal era. You can also schedule a private consultation with our temporal advisors. Shall I guide you to the booking form?"
  }
  if (lower.includes("price") || lower.includes("cost") || lower.includes("budget") || lower.includes("expensive")) {
    return "Our voyages range from \u20AC48,000 for a 6-day Paris Belle Epoque experience to \u20AC95,000 for the Cretaceous expedition. Each package includes luxury temporal suites, a personal era guide, period-appropriate attire, and comprehensive chrono-insurance."
  }
  return "That's a wonderful question. Each of our temporal voyages is crafted to provide the most immersive experience possible. Would you like to explore a specific era, learn about our safety protocols, or discuss booking your first journey?"
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isTyping])

  function handleSend(text?: string) {
    const content = text ?? input.trim()
    if (!content) return
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content }])
    setIsTyping(true)

    setTimeout(() => {
      const reply = getResponse(content)
      setMessages((prev) => [...prev, { role: "assistant", content: reply }])
      setIsTyping(false)
    }, 800 + Math.random() * 600)
  }

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center border border-primary bg-primary text-primary-foreground shadow-2xl transition-all hover:scale-105 ${
          open ? "rotate-0 rounded-lg" : "rounded-full"
        }`}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[480px] w-[360px] flex-col overflow-hidden border border-border bg-card shadow-2xl">
          {/* Header */}
          <div className="border-b border-border bg-secondary px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center border border-primary">
                <span className="font-serif text-sm text-primary">T</span>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  Temporal Concierge
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Always Available
                </p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="flex flex-col gap-4">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "border border-border bg-secondary text-foreground"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 border border-border bg-secondary px-4 py-3 text-muted-foreground">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span className="text-xs">Composing...</span>
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies (show only if 1 message) */}
            {messages.length === 1 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {QUICK_REPLIES.map((qr) => (
                  <button
                    key={qr}
                    onClick={() => handleSend(qr)}
                    className="border border-border px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {qr}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="border-t border-border bg-secondary p-3"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our experiences..."
                className="flex-1 border-0 bg-transparent px-2 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="flex h-9 w-9 items-center justify-center text-primary transition-colors hover:text-foreground disabled:opacity-30"
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
