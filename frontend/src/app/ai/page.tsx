import AIChat from "@/components/ai/AIChat";
import VoiceAssistant from "@/components/ai/VoiceAssistant";

export default function AIPage() {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 md:space-y-8">

      <h1
        className="
          text-3xl
          sm:text-4xl
          md:text-5xl
          font-bold
          text-cyan-400
          break-words
        "
      >
        AI Recruiter Assistant
      </h1>

      <div className="w-full overflow-hidden">
        <AIChat />
      </div>

      <div className="w-full overflow-hidden">
        <VoiceAssistant />
      </div>

    </div>
  );
}