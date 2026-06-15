"use client";

import { motion } from "framer-motion";

import {
  FaNodeJs,
  FaReact,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaAws,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiTypescript,
  SiFlask,
  SiPostgresql,
  SiSqlite,
  SiGoogle,
} from "react-icons/si";

const skills = [
  { name: "Node.js", icon: <FaNodeJs size={20} /> },
  { name: "Express.js", icon: <SiExpress size={20} /> },
  { name: "MongoDB", icon: <SiMongodb size={20} /> },
  { name: "React", icon: <FaReact size={20} /> },
  { name: "Next.js", icon: <SiNextdotjs size={20} /> },
  { name: "TypeScript", icon: <SiTypescript size={20} /> },
  { name: "Flask", icon: <SiFlask size={20} /> },
  { name: "PostgreSQL", icon: <SiPostgresql size={20} /> },
  { name: "SQLite", icon: <SiSqlite size={20} /> },
  { name: "Docker", icon: <FaDocker size={20} /> },
  { name: "AWS", icon: <FaAws size={20} /> },
  { name: "Gemini API", icon: <SiGoogle size={20} /> },
  { name: "Git", icon: <FaGitAlt size={20} /> },
  { name: "GitHub", icon: <FaGithub size={20} /> },
];

const projects = [
  {
    title: "Swastik AI OS",
    description:
      "AI Powered Portfolio Operating System with Recruiter Assistant, Resume Generator, Resume Analyzer and Interview Simulator.",
    github:
      "https://github.com/Swastik-purohit-coder",
  },

  {
    title: "TedBus",
    description:
      "Full Stack Bus Booking Platform inspired by RedBus built using MEAN Stack.",
    github:
      "https://github.com/Swastik-purohit-coder/TedBus",
    live:
      "https://ted-bus.vercel.app/",
  },

  {
    title: "Expense Tracker",
    description:
      "Track expenses, manage budgets and analyze spending.",
    github:
      "https://github.com/Swastik-purohit-coder/Syntecxhub_Expense_Tracker",
    live:
      "https://syntecxhub-expense-tracker-silk.vercel.app/",
  },

  {
    title: "Task Manager",
    description:
      "Task scheduling and productivity management application.",
    github:
      "https://github.com/Swastik-purohit-coder/Syntecxhub_Task_Manager",
    live:
      "https://syntecxhub-task-manager-d8rr.vercel.app/",
  },

  {
    title: "Chat Application",
    description:
      "Real-time messaging application using modern web technologies.",
    github:
      "https://github.com/Swastik-purohit-coder/Syntecxhub_Chat_Application",
    live:
      "https://syntecxhub-chat-application.vercel.app/",
  },

  {
    title: "Quick Note Application",
    description:
      "React + Flask full stack note-taking application with authentication.",
    github:
      "https://github.com/Swastik-purohit-coder/Quick-Note-Application",
    live:
      "https://quick-note-application.vercel.app/",
  },

  {
    title: "Job Portal Backend",
    description:
      "Backend Job Management System built using Node.js, Express and MongoDB.",
    github:
      "https://github.com/Swastik-purohit-coder/Job-Portal-Management-System-Backend",
  },

  {
    title: "Event Management Backend",
    description:
      "REST API for event creation, registration and admin approval workflow.",
    github:
      "https://github.com/Swastik-purohit-coder/Event-Management-System-Backend",
  },
];

const internships = [
  {
    role: "Backend Developer Intern",
    company: "QSkill Pvt. Ltd.",
    duration: "Jun 2026 - Jul 2026",
  },

  {
    role: "Full Stack Web Developer Intern",
    company: "SyntecxHub",
    duration: "Apr 2026 - May 2026",
  },

  {
    role: "UI/UX Developer Intern",
    company: "IVTEX Corporate Solutions",
    duration: "Nov 2025 - Feb 2026",
  },

  {
    role: "Web Development Intern",
    company: "Acmegrade",
    duration: "Jun 2025 - Jul 2025",
  },
];

const achievements = [
  {
    title: "Smart India Hackathon Finalist",
    link:
      "https://github.com/Swastik-purohit-coder/NIDHISETU",
  },

  {
    title: "Winner - College Hackathon",
    link:
      "https://github.com/Swastik-purohit-coder/nagarmitra",
  },

  {
    title: "Winner - BPUT Hackathon",
    link:
      "https://github.com/Swastik-purohit-coder/BPUT-HACKATHONN-",
  },
];

export default function RecruiterPage() {
  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-5xl font-bold text-cyan-400">
          Recruiter Dashboard
        </h1>

        <p className="text-zinc-400 mt-3 text-lg">
          Everything a recruiter needs to know
          about Swastik Kumar Purohit.
        </p>
      </motion.div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-4 text-cyan-400">
          Professional Summary
        </h2>

        <p className="text-zinc-300 leading-relaxed">
          Computer Science Engineering student
          specializing in Backend Development,
          Full Stack Development and Artificial
          Intelligence. Experienced in building
          scalable web applications, REST APIs,
          authentication systems and AI-powered
          products.
        </p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-4 text-cyan-400">
          Education
        </h2>

        <h3 className="font-semibold text-lg">
          Government College of Engineering
          Kalahandi
        </h3>

        <p className="text-zinc-400">
          B.Tech Computer Science & Engineering
        </p>

        <p className="text-zinc-400">
          2024 - 2028
        </p>

        <p className="text-cyan-400 font-semibold mt-3">
          CGPA: 8.5
        </p>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-cyan-400">
          Technical Skills
        </h2>

        <div className="flex flex-wrap gap-3">

          {skills.map((skill) => (
            <div
              key={skill.name}
              className="
                flex items-center gap-2
                px-4 py-2
                rounded-full
                bg-cyan-500/10
                border border-cyan-500/20
                hover:border-cyan-400
                transition
              "
            >
              {skill.icon}
              {skill.name}
            </div>
          ))}

        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-cyan-400">
          Internship Experience
        </h2>

        <div className="space-y-5">

          {internships.map((item) => (
            <div
              key={item.company}
              className="border-l-2 border-cyan-400 pl-4"
            >
              <h3 className="font-semibold text-lg">
                {item.role}
              </h3>

              <p className="text-cyan-400">
                {item.company}
              </p>

              <p className="text-zinc-400">
                {item.duration}
              </p>
            </div>
          ))}

        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-cyan-400">
          Major Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {projects.map((project) => (
            <div
              key={project.title}
              className="
                bg-zinc-800
                rounded-2xl
                p-5
                border border-zinc-700
                hover:border-cyan-400
                hover:scale-[1.02]
                transition
              "
            >
              <h3 className="text-xl font-bold">
                {project.title}
              </h3>

              <p className="text-zinc-400 mt-3">
                {project.description}
              </p>

              <div className="flex gap-3 mt-5 flex-wrap">

                <a
                  href={project.github}
                  target="_blank"
                  className="
                    px-4 py-2
                    rounded-xl
                    bg-zinc-900
                    hover:bg-zinc-700
                  "
                >
                  GitHub
                </a>

                {"live" in project && project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    className="
                      px-4 py-2
                      rounded-xl
                      bg-cyan-500
                      text-black
                      font-semibold
                    "
                  >
                    Live Demo
                  </a>
                )}

              </div>
            </div>
          ))}

        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-cyan-400">
          Achievements
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

          {achievements.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              className="
                bg-zinc-800
                rounded-xl
                p-5
                hover:border
                hover:border-cyan-400
                transition
              "
            >
              {item.title}
            </a>
          ))}

        </div>
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-2xl font-semibold mb-6 text-cyan-400">
          Quick Links
        </h2>

        <div className="flex flex-wrap gap-4">

          <a
            href="https://github.com/Swastik-purohit-coder"
            target="_blank"
            className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/swastik777/"
            target="_blank"
            className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold"
          >
            LinkedIn
          </a>

          <a
            href="/contact"
            className="px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700"
          >
            Contact
          </a>

          <a
  href="/resume/Swastik-Kumar-Purohit-Resume.pdf"
  download
  className="
    px-6 py-3
    rounded-xl
    bg-cyan-500
    text-black
    font-semibold
  "
>
  Download Resume
</a>
        </div>
      </div>

    </div>
  );
}