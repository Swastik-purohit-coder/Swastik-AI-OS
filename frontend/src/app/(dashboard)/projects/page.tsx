"use client";

import { motion } from "framer-motion";
import PageHeader from "@/components/common/PageHeader";

const projects = [
  {
    name: "Swastik AI OS",
    description:
      "AI-powered Operating System Portfolio featuring AI Recruiter Assistant, Resume Generator, Resume Analyzer, Interview Simulator, Voice Assistant, Recruiter Mode and Terminal Mode.",
    tech: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Gemini API",
    ],
    github: "https://github.com/Swastik-purohit-coder/Swastik-AI-OS",
    live: "https://swastik-ai-os.vercel.app/",
  },

  {
    name: "TedBus",
    description:
      "Full Stack Bus Booking Platform inspired by RedBus with Google OAuth authentication, seat selection, booking management and scalable backend APIs.",
    tech: [
      "Angular",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    github:
      "https://github.com/Swastik-purohit-coder/TedBus",
    live: "https://ted-bus.vercel.app/",
  },

  {
    name: "Quick Note Application",
    description:
      "Full Stack Note Taking Application with JWT Authentication, CRUD Operations, Flask Backend and SQLite Database.",
    tech: [
      "React",
      "Flask",
      "SQLite",
      "JWT",
    ],
    github:
      "https://github.com/Swastik-purohit-coder/Quick-Note-Application",
    live:
      "https://quick-note-application.vercel.app/",
  },

  {
    name: "Expense Tracker",
    description:
      "Finance Management Application for tracking income, expenses, budgets and financial analytics.",
    tech: [
      "React",
      "Node.js",
      "MongoDB",
    ],
    github:
      "https://github.com/Swastik-purohit-coder/Syntecxhub_Expense_Tracker",
    live:
      "https://syntecxhub-expense-tracker-silk.vercel.app/",
  },

  {
    name: "Task Manager",
    description:
      "Task Management Platform with CRUD Operations, REST APIs and MongoDB integration.",
    tech: [
      "React",
      "Express",
      "MongoDB",
    ],
    github:
      "https://github.com/Swastik-purohit-coder/Syntecxhub_Task_Manager",
    live:
      "https://syntecxhub-task-manager-d8rr.vercel.app/",
  },

  {
    name: "Real Time Chat Application",
    description:
      "Socket.io based real-time messaging platform supporting instant communication.",
    tech: [
      "React",
      "Socket.io",
      "Node.js",
    ],
    github:
      "https://github.com/Swastik-purohit-coder/Syntecxhub_Chat_Application",
    live:
      "https://syntecxhub-chat-application.vercel.app/",
  },

  {
    name: "Job Portal Management System",
    description:
      "Backend System for managing jobs, applications and recruiter workflows.",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    github:
      "https://github.com/Swastik-purohit-coder/Job-Portal-Management-System-Backend",
    live: "#",
  },

  {
    name: "Event Management Backend",
    description:
      "REST API supporting event creation, registration, capacity validation and admin approval workflows.",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    github:
      "https://github.com/Swastik-purohit-coder/Event-Management-System-Backend",
    live: "#",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >

        <PageHeader
  title="Projects"
  description="A collection of AI, Full Stack and Backend projects showcasing problem-solving, system design and product development skills."
/>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
              }}
              className="
bg-zinc-900
border
border-zinc-800
rounded-2xl
p-6
hover:border-cyan-500
hover:shadow-lg
hover:shadow-cyan-500/20
hover:-translate-y-1
transition-all
duration-300
"
            >

              <h2 className="text-2xl font-semibold text-cyan-400 mb-3">
                {project.name}
              </h2>

              <p className="text-zinc-400 mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">

                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-sm bg-cyan-500/10 border border-cyan-500/20"
                  >
                    {tech}
                  </span>
                ))}

              </div>

              <div className="flex flex-col sm:flex-row gap-4">

                <a
                  href={project.github}
                  target="_blank"
                  className="px-4 py-2 bg-zinc-800 rounded-xl hover:bg-zinc-700"
                >
                  GitHub
                </a>

                {project.live !== "#" && (
                  <a
                    href={project.live}
                    target="_blank"
                    className="px-4 py-2 bg-cyan-500 text-black rounded-xl font-semibold"
                  >
                    Live Demo
                  </a>
                )}

              </div>

            </motion.div>
          ))}

        </div>

      </motion.div>

    </div>
  );
}