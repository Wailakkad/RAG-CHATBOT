"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

type ChatMessage = {
  id: number;
  from: "user" | "bot";
  text: string;
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      from: "bot",
      text: "Hi 👶, I'm the Natural Baby assistant. Ask me anything about our baby care products!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      from: "user",
      text: input.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: userMsg.text }),
      });

      const data = await res.json();

      const botMsg: ChatMessage = {
        id: Date.now() + 1,
        from: "bot",
        text:
          data.answer ??
          "Sorry, something went wrong. Please try asking again about Natural Baby products.",
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          from: "bot",
          text: "Oops, I had trouble replying. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40">
        {!open && (
          <Button
            className="rounded-full h-14 w-14 shadow-[0_8px_32px_rgba(0,69,60,0.25)] bg-primary hover:bg-primary-container hover:text-primary flex items-center justify-center transition-all duration-300"
            onClick={() => setOpen(true)}
          >
            <MessageCircle className="h-6 w-6" />
          </Button>
        )}
      </div>

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96">
          <Card className="flex flex-col h-[520px] shadow-[0_16px_48px_rgba(0,69,60,0.12)] border border-outline/10 rounded-[2rem] bg-surface/90 backdrop-blur-[10px] py-2">
            <div className="flex items-center justify-between px-6 py-3 border-b border-outline/10">
              <div className="flex flex-col">
                <span className="text-label-md text-primary">
                  Natural Baby Assistant
                </span>
                <span className="text-sm text-on-surface-variant">
                  Ask about our baby products
                </span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setOpen(false)}
                className="rounded-full text-on-surface-variant hover:text-on-surface"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <ScrollArea className="flex-1 px-4 py-3 h-[300px]">
              <div className="space-y-3 pr-2">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.from === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`rounded-2xl px-4 py-2.5 text-body-md max-w-[80%] ${
                        msg.from === "user"
                          ? "bg-primary text-on-primary rounded-br-md"
                          : "bg-surface-container text-on-surface rounded-bl-md"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl px-4 py-2.5 text-body-md bg-surface-container text-on-surface rounded-bl-md">
                      Typing…
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            <div className="border-t border-outline/10 px-4 pt-3 pb-4 flex gap-2 items-center">
              <Input
                placeholder="Ask about Natural Baby products..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={loading}
                className="rounded-full border-outline/30 bg-surface-container-low focus-visible:border-primary focus-visible:bg-surface-container transition-all"
              />
              <Button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="rounded-full bg-primary hover:bg-primary-container hover:text-primary text-on-primary px-5 transition-all duration-300"
              >
                Send
              </Button>
            </div>
          </Card>
        </div>
      )}
    </>
  );
}
