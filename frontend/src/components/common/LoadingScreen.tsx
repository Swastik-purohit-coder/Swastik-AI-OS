"use client";

import { useEffect, useState } from "react";

const messages = [
  "Initializing Swastik AI OS...",
  "Loading Skills...",
  "Loading Projects...",
  "Loading AI Modules...",
  "AI Assistant Ready...",
];

export default function LoadingScreen() {
  const [currentMessage, setCurrentMessage] = useState("");

  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      if (index < messages.length) {
        setCurrentMessage(messages[index]);
        index++;
      }
    }, 900);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-full bg-black flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-cyan-400 mb-8">
          Swastik AI OS
        </h1>

        <p className="text-green-400 text-xl font-mono">
          {currentMessage}
        </p>
      </div>
    </div>
  );
}