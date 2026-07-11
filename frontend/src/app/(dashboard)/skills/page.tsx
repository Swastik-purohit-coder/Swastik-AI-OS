import PageHeader from "@/components/common/PageHeader";
import SkillGraph from "@/components/dashboard/SkillGraph";

export default function SkillsPage() {
  return (
    <div>

      <PageHeader
  title="Skills"
  description="Interactive visualization of my technical stack, tools, cloud platforms and AI expertise."
/>

      <SkillGraph />

    </div>
  );
}