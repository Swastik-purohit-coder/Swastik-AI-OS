"use client";

import { useEffect, useRef, useState } from "react";

type VoiceStatus = "idle" | "listening" | "processing" | "speaking";

interface VoiceTurn {
  role: "user" | "ai";
  text: string;
}

export default function VoiceAssistant() {
  const [status, setStatus] = useState<VoiceStatus>("idle");
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const [ttsSupported, setTtsSupported] = useState<boolean>(true);
  const [muted, setMuted] = useState<boolean>(false);
  const [transcript, setTranscript] = useState<string>("");
  const [fallbackInput, setFallbackInput] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [history, setHistory] = useState<VoiceTurn[]>([]);

  const recognitionRef = useRef<any>(null);
  const inFlightRef = useRef<boolean>(false);
  const mutedRef = useRef<boolean>(false);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    setSpeechSupported(Boolean(SpeechRecognition));
    setTtsSupported(typeof window !== "undefined" && "speechSynthesis" in window);

    return () => {
      try {
        recognitionRef.current?.abort?.();
      } catch {
        // ignore cleanup errors
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (status === "speaking") {
      setStatus("idle");
    }
  };

  const speakText = (text: string) => {
    if (!ttsSupported || mutedRef.current || !text.trim()) {
      setStatus("idle");
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 1;
      utterance.pitch = 1;

      utterance.onstart = () => setStatus("speaking");
      utterance.onend = () => setStatus("idle");
      utterance.onerror = () => setStatus("idle");

      setStatus("speaking");
      window.speechSynthesis.speak(utterance);
    } catch {
      setStatus("idle");
    }
  };

  const sendTranscriptToBackend = async (spokenText: string) => {
    const cleanText = spokenText.trim();
    if (!cleanText) {
      setErrorMsg("No speech detected. Please try speaking again.");
      setStatus("idle");
      return;
    }

    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setErrorMsg("");
    setStatus("processing");

    const updatedHistory: VoiceTurn[] = [
      ...history,
      { role: "user", text: cleanText },
    ];
    setHistory(updatedHistory);

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiUrl}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: cleanText,
          conversationHistory: updatedHistory.slice(-8),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        const errText =
          data?.reply ||
          data?.message ||
          "Failed to get a response from AI Assistant.";
        setErrorMsg(errText);
        setStatus("idle");
        return;
      }

      const aiReply = String(data.reply || "").trim();
      setHistory((prev) => [...prev, { role: "ai", text: aiReply }]);
      speakText(aiReply);
    } catch {
      setErrorMsg("Network error: Unable to reach the AI Assistant backend.");
      setStatus("idle");
    } finally {
      inFlightRef.current = false;
    }
  };

  const startListening = () => {
    if (status === "listening" || inFlightRef.current) return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechSupported(false);
      setErrorMsg(
        "Browser speech recognition is not supported here. Use Chrome/Edge or type your question below."
      );
      return;
    }

    stopSpeaking();
    setErrorMsg("");
    setTranscript("");

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    let finalTranscript = "";
    let hasResult = false;

    recognition.onstart = () => {
      setStatus("listening");
    };

    recognition.onresult = (event: any) => {
      let interim = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const chunk = event.results[i][0]?.transcript || "";
        if (event.results[i].isFinal) {
          finalTranscript += chunk + " ";
          hasResult = true;
        } else {
          interim += chunk;
        }
      }
      setTranscript((finalTranscript + interim).trim());
    };

    recognition.onerror = (event: any) => {
      const errCode = event?.error;
      if (errCode === "not-allowed" || errCode === "service-not-allowed") {
        setErrorMsg(
          "Microphone permission was denied. Please allow microphone access in your browser settings."
        );
      } else if (errCode === "no-speech") {
        setErrorMsg("No speech was detected. Please try again.");
      } else if (errCode === "network") {
        setErrorMsg("Speech recognition network error. Please check your connection.");
      } else if (errCode !== "aborted") {
        setErrorMsg(`Voice recognition error: ${errCode || "unknown error"}.`);
      }
      setStatus("idle");
    };

    recognition.onend = () => {
      const textToSend = finalTranscript.trim();
      if (hasResult && textToSend) {
        sendTranscriptToBackend(textToSend);
      } else if (!inFlightRef.current) {
        setStatus((prev) => (prev === "listening" ? "idle" : prev));
      }
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
    } catch {
      setErrorMsg("Could not start microphone recognition. Please try again.");
      setStatus("idle");
    }
  };

  const stopListening = () => {
    try {
      recognitionRef.current?.stop?.();
    } catch {
      setStatus("idle");
    }
  };

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (nextMuted) {
      stopSpeaking();
    }
  };

  const handleFallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fallbackInput.trim() || inFlightRef.current) return;
    const text = fallbackInput.trim();
    setFallbackInput("");
    setTranscript(text);
    await sendTranscriptToBackend(text);
  };

  const statusLabel: Record<VoiceStatus, string> = {
    idle: "Idle — Ready to listen",
    listening: "Listening — Speak your question...",
    processing: "Processing — Thinking...",
    speaking: "Speaking — Reading response aloud...",
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-cyan-400 text-2xl font-bold">
            AI Voice Assistant
          </h2>
          <p className="text-sm text-zinc-400 mt-1">
            Ask about Swastik&apos;s skills, projects, internships, or education using your voice.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-xs font-medium text-zinc-200">
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              status === "listening"
                ? "bg-red-500 animate-pulse"
                : status === "processing"
                  ? "bg-yellow-400 animate-pulse"
                  : status === "speaking"
                    ? "bg-cyan-400 animate-pulse"
                    : "bg-zinc-500"
            }`}
          />
          <span>{statusLabel[status]}</span>
        </div>
      </div>

      {!speechSupported && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 text-yellow-200 text-sm rounded-xl p-4">
          Browser Speech Recognition is not supported in this browser. Use Chrome, Edge, or Safari for voice input, or type your question below.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {status === "listening" ? (
          <button
            type="button"
            onClick={stopListening}
            className="px-5 py-3 rounded-xl bg-red-500 hover:bg-red-400 text-white font-semibold transition"
          >
            ⏹ Stop Listening
          </button>
        ) : (
          <button
            type="button"
            onClick={startListening}
            disabled={!speechSupported || status === "processing"}
            className="px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition disabled:opacity-50"
          >
            🎤 Start Voice
          </button>
        )}

        {status === "speaking" && (
          <button
            type="button"
            onClick={stopSpeaking}
            className="px-4 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-medium transition"
          >
            🔇 Stop Speech
          </button>
        )}

        <button
          type="button"
          onClick={toggleMute}
          className={`px-4 py-3 rounded-xl border font-medium transition ${
            muted
              ? "bg-zinc-800 border-red-500/40 text-red-300"
              : "bg-zinc-800 border-zinc-700 text-zinc-200 hover:bg-zinc-700"
          }`}
        >
          {muted ? "🔇 Voice Muted" : "🔊 Voice Unmuted"}
        </button>
      </div>

      {transcript && (
        <div className="bg-zinc-800/80 border border-zinc-700 rounded-xl p-4">
          <p className="text-xs uppercase tracking-wider text-zinc-400 mb-1">
            Recognized Speech
          </p>
          <p className="text-white text-sm">{transcript}</p>
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-500/10 border border-red-500/40 text-red-300 text-sm rounded-xl p-4">
          {errorMsg}
        </div>
      )}

      {history.length > 0 && (
        <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
          {history.map((item, index) => (
            <div
              key={index}
              className={`rounded-xl p-4 text-sm whitespace-pre-wrap ${
                item.role === "user"
                  ? "bg-cyan-500/10 border border-cyan-500/30 text-cyan-100"
                  : "bg-zinc-800 border border-zinc-700 text-zinc-100"
              }`}
            >
              <p className="text-xs font-semibold uppercase tracking-wider mb-1 text-zinc-400">
                {item.role === "user" ? "You" : "Swastik AI Assistant"}
              </p>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      )}

      {!speechSupported && (
        <form onSubmit={handleFallbackSubmit} className="flex gap-3 pt-2">
          <input
            type="text"
            value={fallbackInput}
            onChange={(e) => setFallbackInput(e.target.value)}
            placeholder="Type a question for the AI Assistant..."
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-cyan-500"
          />
          <button
            type="submit"
            disabled={status === "processing" || !fallbackInput.trim()}
            className="px-5 py-3 rounded-xl bg-cyan-500 text-black font-semibold text-sm disabled:opacity-50"
          >
            Send
          </button>
        </form>
      )}
    </div>
  );
}
