import AIChat from "@/components/ai/AIChat";
import VoiceAssistant from "@/components/ai/VoiceAssistant";
import PageHeader from "@/components/common/PageHeader";

export default function AIPage() {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 md:space-y-8">

      <PageHeader
  title="AI Recruiter Assistant"
  description="Ask anything about Swastik Kumar Purohit's education, projects, internships and technical skills."
/>

      <div className="w-full overflow-hidden">
        <VoiceAssistant />
      </div>

    </div>
  );
}