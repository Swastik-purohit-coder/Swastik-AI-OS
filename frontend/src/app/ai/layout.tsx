import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function AILayout({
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