"use client";

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import NeuralBackground from "@/components/three/NeuralBackground";
import CommandMenu from "@/components/common/CommandMenu";
import FloatingAIWidget from "@/components/ai/FloatingAIWidget";
import { motion } from "framer-motion";
import { useSidebar } from "@/context/SidebarContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isOpen } = useSidebar();

  return (
    <div className="bg-black min-h-screen text-white overflow-x-hidden">

      <NeuralBackground />

      <CommandMenu />

      <FloatingAIWidget />

      <Sidebar />

      <motion.div
        animate={{
          marginLeft: isOpen ? 260 : 0,
        }}
        transition={{
          duration: 0.4,
          ease: "easeInOut",
        }}
      >
        <Navbar />

       <main className="p-4 md:p-8">
          {children}
        </main>
      </motion.div>

    </div>
  );
}