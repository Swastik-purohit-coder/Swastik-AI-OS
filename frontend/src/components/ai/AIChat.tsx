"use client";

import { useState } from "react";
import TypingText from "./TypingText";

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: "Hello 👋 I am Swastik AI Recruiter Assistant. Ask me anything about Swastik.",
    },
  ]);

  const suggestedQuestions = [
    "Tell me about Swastik",
    "Why should I hire him?",
    "Show backend projects",
    "What are his strongest skills?",
  ];

  const sendMessage = async (customMessage?: string) => {
    const finalMessage = customMessage || message;

    if (!finalMessage.trim()) return;

    const userMessage = {
      role: "user" as const,
      text: finalMessage,
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(
        `${apiUrl}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: finalMessage,
            conversationHistory: messages.slice(-8),
          }),
        }
      );

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "Failed to connect to AI Assistant.",
        },
      ]);
    }

    setMessage("");
    setLoading(false);
  };

  return (
    <div
      className="
        bg-zinc-900
        border
        border-zinc-800
        rounded-2xl
        h-full
        min-h-0
        flex
        flex-col
        overflow-hidden
      "
    >
      {/* Header */}

      <div className="shrink-0 p-3 md:p-4 border-b border-zinc-800">
        <h2 className="text-cyan-400 text-lg md:text-xl font-bold">
          AI Recruiter Assistant
        </h2>
      </div>

      {/* Suggested Questions */}

      <div className="shrink-0 p-3 md:p-4 border-b border-zinc-800">
        <p className="text-zinc-400 text-sm mb-3">
          🤖 Ask me about Swastik
        </p>

        <div className="flex flex-wrap gap-2 max-w-full">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              onClick={() => sendMessage(question)}
              className="
                inline-flex
                min-w-0
                px-2
                sm:px-3
                py-2
                rounded-lg
                bg-cyan-500/10
                border
                border-cyan-500/20
                text-cyan-400
                text-xs
                sm:text-sm
                hover:bg-cyan-500/20
                transition
                text-left
                whitespace-normal
                wrap-anywhere
                max-w-full
                leading-snug
              "
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}

      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 md:p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-xl wrap-anywhere whitespace-pre-wrap ${
              msg.role === "user"
                ? "bg-cyan-500 text-black ml-auto max-w-[88%] sm:max-w-[80%] md:max-w-[70%]"
                : "bg-zinc-800 text-white max-w-[88%] sm:max-w-[80%] md:max-w-[70%]"
            }`}
          >
            {msg.role === "ai" ? (
              <TypingText text={msg.text} />
            ) : (
              msg.text
            )}
          </div>
        ))}

        {loading && (
          <div className="bg-zinc-800 p-3 rounded-xl w-fit max-w-[70%] wrap-anywhere">
            Thinking...
          </div>
        )}
      </div>

      {/* Input */}

      <div className="shrink-0 p-3 md:p-4 border-t border-zinc-800">
        <div className="flex flex-row items-stretch gap-2 sm:gap-3">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                sendMessage();
              }
            }}
            placeholder="Ask about Swastik..."
            className="
              min-w-0
              flex-1
              bg-zinc-800
              rounded-xl
              px-4
              py-3
              outline-none
              text-sm
              md:text-base
            "
          />

          <button
            onClick={() => sendMessage()}
            className="
              min-w-23
              sm:min-w-24
              px-4
              py-3
              rounded-xl
              bg-cyan-500
              text-black
              font-semibold
              hover:bg-cyan-400
              transition
              shrink-0
            "
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}