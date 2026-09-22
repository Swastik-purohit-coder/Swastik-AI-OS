"use client";

import { useState } from "react";

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);

  const startListening = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.start();

    setListening(true);

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(
        `${apiUrl}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: transcript,
          }),
        }
      );

      const data = await response.json();

      const speech = new SpeechSynthesisUtterance(
        data.reply
      );

      speechSynthesis.speak(speech);

      setListening(false);
    };
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

      <h2 className="text-cyan-400 text-2xl font-bold mb-4">
        Voice Assistant
      </h2>

      <button
        onClick={startListening}
        className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold"
      >
        {listening ? "Listening..." : "🎤 Start Voice"}
      </button>

    </div>
  );
}