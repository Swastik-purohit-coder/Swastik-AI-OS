import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function SkillsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DashboardLayout>
      {children}
    </DashboardLayout>
  );
}