"use client";

import { motion } from "framer-motion";
import { useSidebar } from "@/context/SidebarContext";
import Link from "next/link";

export default function Navbar() {
  const { isOpen, setIsOpen } = useSidebar();

  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-4 md:px-8">

      <div className="flex items-center gap-5">

        <button
          onClick={() =>
            setIsOpen(!isOpen)
          }
          className="
            relative
            w-10
            h-10
            flex
            items-center
            justify-center
          "
        >
          <motion.span
            animate={{
              rotate: isOpen
                ? 45
                : 0,
              y: isOpen
                ? 8
                : 0,
            }}
            className="
              absolute
              w-7
              h-0.5
              bg-cyan-400
            "
          />

          <motion.span
            animate={{
              opacity: isOpen
                ? 0
                : 1,
            }}
            className="
              absolute
              w-7
              h-0.5
              bg-cyan-400
            "
          />

          <motion.span
            animate={{
              rotate: isOpen
                ? -45
                : 0,
              y: isOpen
                ? -8
                : 0,
            }}
            className="
              absolute
              w-7
              h-0.5
              bg-cyan-400
            "
          />
        </button>

        <h2 className="text-lg font-semibold">
          AI Dashboard
        </h2>

      </div>

      <div className="flex items-center gap-4">

        <Link
          href="/terminal"
          className="
            px-5
            py-2
            border
            border-green-500
            rounded-xl
            text-green-400
            hover:bg-green-500/10
          "
        >
          Terminal
        </Link>

        <div className="hidden md:block">
 Ctrl + K
</div>

        <div className="w-3 h-3 rounded-full bg-green-500" />
        <div className="w-3 h-3 rounded-full bg-yellow-500" />
        <div className="w-3 h-3 rounded-full bg-red-500" />

      </div>
    </header>
  );
}