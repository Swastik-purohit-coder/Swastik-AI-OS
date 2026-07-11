"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  description: string;
}

export default function PageHeader({
  title,
  description,
}: PageHeaderProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mb-12"
    >
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-gradient-to-r from-cyan-500/10 via-zinc-950 to-blue-500/10 p-8 md:p-10">

        {/* Glow Effect */}
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-10 h-32 w-32 rounded-full bg-blue-500/10 blur-3xl" />

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-cyan-400">
          {title}
        </h1>

        <p className="mt-4 max-w-3xl text-zinc-300 text-lg">
          {description}
        </p>

      </div>
    </motion.section>
  );
}