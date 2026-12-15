"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { chatFlow, ChatNode } from "@/lib/chat-flow";

type Phase = "closed" | "expanding" | "open" | "shrinking";

interface ChatMessage {
  type: "bot" | "user" | "typing";
  text: string;
}

export const ChatWidget = () => {
  const [phase, setPhase] = useState<Phase>("closed");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentNode, setCurrentNode] = useState<ChatNode | null>(null);
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [showOptions, setShowOptions] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, []);

  const showNode = useCallback((node: ChatNode, userMessage?: string) => {
    const newMessages: ChatMessage[] = userMessage
      ? [{ type: "user", text: userMessage }]
      : [];

    setShowOptions(false);
    setCurrentNode(node);
    setMessages((prev) => [...prev, ...newMessages]);
    setVisibleMessages(0);

    const baseDelay = userMessage ? 800 : 500;

    setMessages((prev) => [...prev, { type: "typing", text: "" }]);

    node.messages.forEach((msg, i) => {
      setTimeout(() => {
        setMessages((prev) => {
          const withoutTyping = prev.filter((m) => m.type !== "typing");
          const updated = [...withoutTyping, { type: "bot" as const, text: msg }];
          if (i < node.messages.length - 1) {
            updated.push({ type: "typing" as const, text: "" });
          }
          return updated;
        });
        setVisibleMessages(i + 1);
      }, baseDelay + i * 1000);
    });

    setTimeout(() => {
      setShowOptions(true);
    }, baseDelay + node.messages.length * 1000);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, showOptions, scrollToBottom]);

  const open = useCallback(() => {
    setPhase("expanding");
    setTimeout(() => {
      setPhase("open");
      showNode(chatFlow.welcome);
    }, 300);
  }, [showNode]);

  const close = useCallback(() => {
    setPhase("shrinking");
    setTimeout(() => {
      setPhase("closed");
      setMessages([]);
      setCurrentNode(null);
      setVisibleMessages(0);
      setShowOptions(false);
    }, 300);
  }, []);

  useEffect(() => {
    if (phase !== "open") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, close]);

  const handleOption = useCallback(
    (label: string, nextId: string) => {
      const nextNode = chatFlow[nextId];
      if (nextNode) {
        showNode(nextNode, label);
      }
    },
    [showNode],
  );

  const renderMessage = (text: string) => {
    return text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  };

  if (phase === "closed") {
    return (
      <button
        ref={buttonRef}
        onClick={open}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-accent text-white shadow-lg transition-all duration-300 hover:bg-accent-hover hover:scale-110 hover:shadow-xl flex items-center justify-center"
        aria-label="Open chat"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </button>
    );
  }

  return (
    <>
      {phase === "open" && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px]"
          onClick={close}
          aria-hidden="true"
        />
      )}

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chat with Mira"
        className={`fixed z-50 bg-surface border border-border rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ease-out ${
          phase === "expanding" || phase === "open"
            ? "bottom-6 right-6 w-[380px] h-[520px] opacity-100 scale-100"
            : "bottom-6 right-6 w-14 h-14 opacity-0 scale-75"
        }`}
        style={{
          maxHeight: "calc(100vh - 48px)",
          maxWidth: "calc(100vw - 48px)",
        }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium">Mira</p>
              <p className="text-xs text-muted">Arcline Build Assistant</p>
            </div>
          </div>
          <button
            onClick={close}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-muted transition-colors hover:text-foreground hover:bg-surface-alt"
            aria-label="Close chat"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-3" aria-live="polite" aria-relevant="additions">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"} animate-fade-in-up`}
              style={{ animationDuration: "0.3s" }}
            >
              {msg.type === "typing" ? (
                <div className="bg-surface-alt rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1" role="status" aria-label="Mira is typing">
                  <span className="w-2 h-2 rounded-full bg-muted animate-bounce [animation-delay:0ms]" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-muted animate-bounce [animation-delay:150ms]" aria-hidden="true" />
                  <span className="w-2 h-2 rounded-full bg-muted animate-bounce [animation-delay:300ms]" aria-hidden="true" />
                </div>
              ) : (
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.type === "user"
                      ? "bg-accent text-white rounded-br-md"
                      : "bg-surface-alt text-foreground rounded-bl-md"
                  }`}
                  dangerouslySetInnerHTML={{ __html: renderMessage(msg.text) }}
                />
              )}
            </div>
          ))}

          {showOptions && currentNode && (
            <div className="flex flex-col gap-2 pt-2 animate-fade-in-up" style={{ animationDuration: "0.3s" }}>
              {currentNode.options.map((opt) => (
                <button
                  key={opt.label}
                  onClick={() => handleOption(opt.label, opt.next)}
                  className="text-left text-sm px-4 py-2.5 rounded-xl border border-border bg-surface transition-all duration-200 hover:border-accent hover:text-accent"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};
