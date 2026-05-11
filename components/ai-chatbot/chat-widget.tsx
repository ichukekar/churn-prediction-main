"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User, Loader2, Minimize2, Maximize2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "Hello! I'm ChurnGuard AI, your intelligent assistant for customer churn prediction. How can I help you today?",
    timestamp: new Date(),
  },
]

const quickReplies = [
  "How does churn prediction work?",
  "What factors affect churn?",
  "Show me high-risk customers",
  "How to improve retention?",
]

// Simulated AI responses
const aiResponses: Record<string, string> = {
  "how does churn prediction work": "Our ML model analyzes customer data including tenure, contract type, monthly charges, and service usage patterns. It uses a Random Forest classifier trained on historical data to predict the probability of a customer leaving. The model achieves 94.2% accuracy in identifying at-risk customers.",
  "what factors affect churn": "Key factors that influence customer churn include:\n\n1. **Contract Type** - Month-to-month contracts have 3x higher churn\n2. **Tenure** - Customers with < 12 months tenure are more likely to leave\n3. **Monthly Charges** - Higher charges correlate with increased churn risk\n4. **Payment Method** - Electronic check users show higher churn rates\n5. **Support Services** - Lack of tech support or online security increases risk",
  "show me high-risk customers": "Based on recent predictions, here are your top high-risk customers:\n\n1. **John Anderson** (ID #4521) - 87% churn probability\n   - Month-to-month contract, 3 months tenure\n   \n2. **Emily Davis** (ID #5789) - 72% churn probability\n   - Month-to-month contract, no tech support\n   \nI recommend prioritizing outreach to these customers with retention offers.",
  "how to improve retention": "Here are proven strategies to improve customer retention:\n\n1. **Contract Upgrades** - Offer discounts for annual/biennial contracts\n2. **Bundle Services** - Add online security & tech support at reduced rates\n3. **Loyalty Programs** - Reward long-term customers with perks\n4. **Proactive Support** - Reach out before customers experience issues\n5. **Exit Surveys** - Learn why customers leave to prevent future churn\n\nWould you like me to generate retention offers for specific at-risk customers?",
  "default": "I understand you're asking about customer churn prediction. I can help you with:\n\n- Understanding how our ML model works\n- Explaining factors that affect churn\n- Identifying high-risk customers\n- Providing retention strategies\n\nCould you please be more specific about what you'd like to know?",
}

function getAIResponse(input: string): string {
  const normalizedInput = input.toLowerCase().trim()
  
  for (const [key, response] of Object.entries(aiResponses)) {
    if (normalizedInput.includes(key) || key.includes(normalizedInput)) {
      return response
    }
  }
  
  // Check for partial matches
  if (normalizedInput.includes("churn") && normalizedInput.includes("predict")) {
    return aiResponses["how does churn prediction work"]
  }
  if (normalizedInput.includes("factor") || normalizedInput.includes("affect") || normalizedInput.includes("cause")) {
    return aiResponses["what factors affect churn"]
  }
  if (normalizedInput.includes("risk") || normalizedInput.includes("high") || normalizedInput.includes("customer")) {
    return aiResponses["show me high-risk customers"]
  }
  if (normalizedInput.includes("retention") || normalizedInput.includes("improve") || normalizedInput.includes("strategy")) {
    return aiResponses["how to improve retention"]
  }
  
  return aiResponses["default"]
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI thinking
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const aiResponse: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: getAIResponse(input),
      timestamp: new Date(),
    }

    setIsTyping(false)
    setMessages((prev) => [...prev, aiResponse])
  }

  const handleQuickReply = (reply: string) => {
    setInput(reply)
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg z-50"
        size="icon"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    )
  }

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 flex flex-col bg-card border border-border rounded-2xl shadow-2xl overflow-hidden transition-all duration-300",
        isMinimized ? "w-80 h-16" : "w-96 h-[600px] max-h-[80vh]"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-primary/10 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">ChurnGuard AI</h3>
            <p className="text-xs text-muted-foreground">
              {isTyping ? "Typing..." : "Online"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8"
            onClick={() => setIsMinimized(!isMinimized)}
          >
            {isMinimized ? (
              <Maximize2 className="w-4 h-4" />
            ) : (
              <Minimize2 className="w-4 h-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8"
            onClick={() => setIsOpen(false)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <ScrollArea className="flex-1 p-4" ref={scrollRef}>
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex gap-3",
                    message.role === "user" && "flex-row-reverse"
                  )}
                >
                  <Avatar className="w-8 h-8 flex-shrink-0">
                    <AvatarFallback
                      className={cn(
                        message.role === "assistant"
                          ? "bg-primary/20 text-primary"
                          : "bg-secondary text-foreground"
                      )}
                    >
                      {message.role === "assistant" ? (
                        <Bot className="w-4 h-4" />
                      ) : (
                        <User className="w-4 h-4" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div
                    className={cn(
                      "max-w-[75%] rounded-2xl px-4 py-2.5",
                      message.role === "assistant"
                        ? "bg-secondary/50 rounded-tl-sm"
                        : "bg-primary text-primary-foreground rounded-tr-sm"
                    )}
                  >
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p
                      className={cn(
                        "text-[10px] mt-1",
                        message.role === "assistant"
                          ? "text-muted-foreground"
                          : "text-primary-foreground/70"
                      )}
                    >
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-primary/20 text-primary">
                      <Bot className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-secondary/50 rounded-2xl rounded-tl-sm px-4 py-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Quick Replies */}
          <div className="px-4 pb-2">
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleQuickReply(reply)}
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary/50 hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="flex gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about churn prediction..."
                className="flex-1 bg-secondary/50"
                disabled={isTyping}
              />
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim() || isTyping}
              >
                {isTyping ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </form>
          </div>
        </>
      )}
    </div>
  )
}
