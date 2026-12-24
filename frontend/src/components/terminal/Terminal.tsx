"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export default function Terminal() {
  const router = useRouter();

  const [history, setHistory] = useState<string[]>([
    "========================================",
    "SWASTIK AI OS TERMINAL v3.0",
    "STATUS : ONLINE",
    "AI MODULES : ACTIVE",
    "SYSTEM HEALTH : 100%",
    "========================================",
    "",
    "Type 'help' to begin.",
  ]);

  const [command, setCommand] = useState("");

  const commandHistory = useRef<string[]>([]);
  const historyIndex = useRef(-1);

  const executeCommand = () => {
    const cmd = command.toLowerCase().trim();

    let output = "";

    switch (cmd) {
      case "help":
        output = `
AVAILABLE COMMANDS

about         -> About Swastik
skills        -> Technical Skills
projects      -> Major Projects
experience    -> Internship Experience
education     -> Academic Details
github        -> Open GitHub
linkedin      -> Open LinkedIn
resume        -> Download Resume
contact       -> Contact Page
interview     -> Interview Simulator
analyze       -> Resume Analyzer
hire          -> Why Hire Swastik

achievements  -> Awards & Hackathons
stats         -> Portfolio Statistics
techstack     -> Full Technology Stack

SPECIAL

whoami
swastik
tedbus
aios

clear
`;
        break;

      case "about":
        output = `
SWASTIK KUMAR PUROHIT

Backend Developer
Full Stack Developer
AI Builder

B.Tech Computer Science Engineering

Government College of Engineering
Kalahandi

Passionate about scalable backend systems,
AI applications, cloud technologies and
modern web development.
`;
        break;

      case "skills":
        output = `
TECHNICAL SKILLS

BACKEND
✔ Node.js
✔ Express.js
✔ Flask
✔ REST APIs
✔ JWT Authentication

FRONTEND
✔ React.js
✔ Next.js
✔ Angular
✔ TypeScript
✔ Tailwind CSS

DATABASES
✔ MongoDB
✔ PostgreSQL
✔ SQLite

AI & AUTOMATION
✔ Gemini API
✔ Prompt Engineering
✔ AI Chatbots
✔ Resume Analysis
✔ Interview Simulation

TOOLS
✔ Git
✔ GitHub
✔ Docker
✔ Postman
✔ VS Code

CLOUD
✔ AWS
✔ Vercel
✔ Render
`;
        break;

      case "projects":
        output = `
MAJOR PROJECTS

1. Swastik AI OS

2. TedBus
   Full Stack Bus Booking Platform

3. Expense Tracker

4. Task Manager

5. Real Time Chat Application

6. Quick Note Application

7. Job Portal Management System

8. Event Management Backend

Total Projects Built : 15+
`;
        break;

      case "experience":
        output = `
INTERNSHIP EXPERIENCE

1. Backend Developer Intern
   QSkill Pvt. Ltd.

2. Full Stack Developer Intern
   SyntecxHub

3. UI/UX Developer Intern
   IVTEX Corporate Solutions

4. Web Development Intern
   Acmegrade

Worked With:
✔ Node.js
✔ Express.js
✔ MongoDB
✔ React
✔ Next.js
✔ REST APIs
`;
        break;

      case "education":
        output = `
EDUCATION

B.Tech Computer Science Engineering

Government College of Engineering
Kalahandi

Duration:
2024 - 2028

Current CGPA:
8.5
`;
        break;

      case "github":
        window.open(
          "https://github.com/Swastik-purohit-coder",
          "_blank"
        );

        output = "Opening GitHub Profile...";
        break;

      case "linkedin":
        window.open(
          "https://www.linkedin.com/in/swastik777/",
          "_blank"
        );

        output = "Opening LinkedIn Profile...";
        break;

      case "resume":
        window.open(
          "/resume/Swastik%20Kumar%20Purohit%20Resume.pdf",
          "_blank"
        );

        output =
          "Downloading Swastik Kumar Purohit Resume...";
        break;

      case "achievements":
        output = `
ACHIEVEMENTS

🏆 Smart India Hackathon Finalist

🏆 Winner - College Hackathon

🏆 Winner - BPUT Hackathon

🏆 Multiple Internship Offers

🏆 Built 15+ Projects

🏆 AI Powered Portfolio Operating System
`;
        break;

      case "stats":
        output = `
PORTFOLIO STATISTICS

Projects Built      : 15+

Internships         : 4

Hackathons          : 3

Technologies        : 25+

CGPA                : 8.5

GitHub Repositories : Active

Status              : Open To Opportunities
`;
        break;

      case "techstack":
        output = `
FULL TECH STACK

FRONTEND
React
Next.js
Angular
TypeScript
Tailwind CSS

BACKEND
Node.js
Express.js
Flask

DATABASE
MongoDB
PostgreSQL
SQLite

AI
Gemini API
Prompt Engineering

DEVOPS
Docker
AWS
GitHub
Vercel
Render
`;
        break;

      case "tedbus":
        output = `
TEDBUS

Full Stack Bus Booking Platform

Tech Stack

✔ Angular
✔ Node.js
✔ Express.js
✔ MongoDB

Live Demo:
https://ted-bus.vercel.app/
`;
        break;

      case "aios":
        output = `
SWASTIK AI OS

FEATURES

✔ AI Recruiter Assistant

✔ Voice Assistant

✔ Resume Analyzer

✔ Interview Simulator

✔ Recruiter Dashboard

✔ Interactive Skill Graph

✔ Terminal Mode

✔ GitHub Integration

Version : 3.0

Status : Stable
`;
        break;

      case "whoami":
        output = `
NAME

Swastik Kumar Purohit

ROLE

Backend Developer
Full Stack Developer
AI Builder

CGPA

8.5

STATUS

Open To Opportunities
`;
        break;

      case "hire":
        output = `
WHY HIRE SWASTIK?

✔ Strong Backend Development

✔ Full Stack Development

✔ AI Integration Experience

✔ MongoDB Expertise

✔ Cloud Deployment Knowledge

✔ Problem Solving Skills

✔ Fast Learner

✔ Product Thinking

✔ Modern Tech Stack Experience

✔ Internship Experience
`;
        break;

      case "contact":
        router.push("/contact");
        output = "Opening Contact Page...";
        break;

      case "interview":
        router.push("/interview");
        output = "Opening Interview Simulator...";
        break;

      case "analyze":
        router.push("/resume-analyzer");
        output = "Opening Resume Analyzer...";
        break;

      case "swastik":
        output = `
CREATOR DETECTED

Welcome Swastik 🚀

AI OS Running Successfully

All Systems Operational
`;
        break;

      case "clear":
        setHistory([
          "SWASTIK AI OS TERMINAL CLEARED",
          "Type 'help' to continue.",
        ]);
        setCommand("");
        return;

      default:
        output =
          "Unknown command. Type 'help' to see available commands.";
    }

    setHistory((prev) => [
      ...prev,
      `> ${cmd}`,
      output,
    ]);

    setCommand("");
  };

  return (
    <div className="min-h-screen bg-black text-green-400 p-4 md:p-8 font-mono text-sm md:text-base">
      <div className="w-full max-w-6xl mx-auto bg-black border border-green-500 rounded-2xl p-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">

        {history.map((line, index) => (
          <pre
            key={index}
            className="whitespace-pre-wrap mb-2"
          >
            {line}
          </pre>
        ))}

        <div className="flex items-center mt-4">
          <span className="mr-2 text-green-400">
            &gt;
          </span>

          <input
            autoFocus
            value={command}
            onChange={(e) =>
              setCommand(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                commandHistory.current.push(command);
                historyIndex.current =
                  commandHistory.current.length;

                executeCommand();
              }

              if (e.key === "ArrowUp") {
                if (historyIndex.current > 0) {
                  historyIndex.current--;

                  setCommand(
                    commandHistory.current[
                      historyIndex.current
                    ]
                  );
                }
              }

              if (e.key === "ArrowDown") {
                if (
                  historyIndex.current <
                  commandHistory.current.length - 1
                ) {
                  historyIndex.current++;

                  setCommand(
                    commandHistory.current[
                      historyIndex.current
                    ]
                  );
                }
              }
            }}
            className="bg-transparent outline-none flex-1 text-green-400"
          />
        </div>
      </div>
    </div>
  );
}