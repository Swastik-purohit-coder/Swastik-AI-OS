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
      const response = await fetch(
       `${process.env.NEXT_PUBLIC_API_URL}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: finalMessage,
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
    } catch (error) {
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
        h-[550px]
        md:h-[650px]
        flex
        flex-col
        overflow-hidden
      "
    >
      {/* Header */}

      <div className="p-4 border-b border-zinc-800">
        <h2 className="text-cyan-400 text-lg md:text-xl font-bold">
          AI Recruiter Assistant
        </h2>
      </div>

      {/* Suggested Questions */}

      <div className="p-4 border-b border-zinc-800">
        <p className="text-zinc-400 text-sm mb-3">
          🤖 Ask me about Swastik
        </p>

        <div className="flex flex-wrap gap-2 max-w-full">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              onClick={() => sendMessage(question)}
              className="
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
                break-words
                max-w-full
              "
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-xl break-words whitespace-pre-wrap ${
              msg.role === "user"
                ? "bg-cyan-500 text-black ml-auto max-w-[95%] md:max-w-[80%]"
                : "bg-zinc-800 text-white max-w-[95%] md:max-w-[80%]"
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
          <div className="bg-zinc-800 p-3 rounded-xl w-fit">
            Thinking...
          </div>
        )}
      </div>

      {/* Input */}

      <div className="p-3 md:p-4 border-t border-zinc-800">
        <div className="flex flex-col sm:flex-row gap-3">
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
              px-5
              py-3
              rounded-xl
              bg-cyan-500
              text-black
              font-semibold
              hover:bg-cyan-400
              transition
              w-full
              sm:w-auto
            "
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}