"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useSidebar } from "@/context/SidebarContext";

const menuItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Skills", href: "/skills" },
  { name: "Projects", href: "/projects" },
  { name: "AI Assistant", href: "/ai" },
  { name: "Interview Simulator", href: "/interview" },
  { name: "Resume Analyzer", href: "/resume-analyzer" },
  { name: "Terminal", href: "/terminal" },
  { name: "Recruiter", href: "/recruiter" },
  { name: "Contact", href: "/contact" },
];

export default function Sidebar() {
  const { isOpen, setIsOpen } = useSidebar();

  return (
    <motion.aside
      initial={false}
      animate={{
        width: isOpen ? 260 : 0,
        opacity: isOpen ? 1 : 0,
      }}
      transition={{
        duration: 0.4,
        ease: "easeInOut",
      }}
      className="
fixed
top-0
left-0
h-screen
w-full
md:w-[260px]
"
    >
      {/* Logo */}

      <div className="p-6 border-b border-zinc-800">
        <motion.h1
          animate={{
            opacity: isOpen ? 1 : 0,
          }}
          transition={{
            delay: 0.1,
          }}
          className="
            text-cyan-400
            text-2xl
            font-bold
            whitespace-nowrap
          "
        >
          Swastik AI OS
        </motion.h1>

        <motion.p
          animate={{
            opacity: isOpen ? 1 : 0,
          }}
          transition={{
            delay: 0.2,
          }}
          className="
            text-xs
            text-zinc-500
            mt-1
            whitespace-nowrap
          "
        >
          AI Powered Portfolio
        </motion.p>
      </div>

      {/* Navigation */}

      <nav className="p-4 flex flex-col gap-2">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.name}
            animate={{
              opacity: isOpen ? 1 : 0,
              x: isOpen ? 0 : -20,
            }}
            transition={{
              delay: index * 0.04,
            }}
          >
            <Link
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="
                block
                px-4
                py-3
                rounded-xl
                text-zinc-300
                hover:bg-cyan-500/10
                hover:text-cyan-400
                hover:border
                hover:border-cyan-500/20
                transition-all
                duration-300
              "
            >
              {item.name}
            </Link>
          </motion.div>
        ))}
      </nav>

      {/* Footer */}

      <motion.div
        animate={{
          opacity: isOpen ? 1 : 0,
        }}
        className="
          absolute
          bottom-6
          left-6
          text-xs
          text-zinc-600
          whitespace-nowrap
        "
      >
        Version 3.0 🚀
      </motion.div>
    </motion.aside>
  );
}