"use client";

import { motion } from "framer-motion";

const skills = {
  Languages: [
    "C",
    "C++",
    "Java",
    "Python",
    "JavaScript",
    "TypeScript",
  ],

  Frontend: [
    "React",
    "Next.js",
    "Angular",
    "Redux",
    "Tailwind CSS",
  ],

  Backend: [
    "Node.js",
    "Express.js",
    "Flask",
    "REST APIs",
    "JWT Authentication",
  ],

  Database: [
    "MongoDB",
    "PostgreSQL",
    "SQLite",
    "Prisma ORM",
  ],

  Tools: [
    "Git",
    "GitHub",
    "Postman",
    "Docker",
    "AWS",
    "Vercel",
    "Render",
  ],
};

const internships = [
  {
    company: "QSkill Pvt. Ltd.",
    role: "Backend Developer Intern",
    duration: "Jun 2026 - Jul 2026",
  },

  {
    company: "SyntecxHub",
    role: "Full Stack Web Developer Intern",
    duration: "Apr 2026 - May 2026",
  },

  {
    company: "IVTEX Corporate Solutions",
    role: "UI/UX Developer Intern",
    duration: "Nov 2025 - Feb 2026",
  },

  {
    company: "Acmegrade",
    role: "Web Development Intern",
    duration: "Jun 2025 - Jul 2025",
  },
];

const achievements = [
  {
    title: "Smart India Hackathon Finalist",
    github:
      "https://github.com/Swastik-purohit-coder/NIDHISETU",
  },

  {
    title: "Winner - College Hackathon",
    github:
      "https://github.com/Swastik-purohit-coder/nagarmitra",
  },

  {
    title: "Winner - BPUT Hackathon",
    github:
      "https://github.com/Swastik-purohit-coder/BPUT-HACKATHONN-",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">

      <div className="max-w-7xl mx-auto">

        {/* HERO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="mb-16"
        >
          <h1 className="text-5xl font-bold text-cyan-400 mb-4">
            About Me
          </h1>

          <p className="text-zinc-400 text-lg leading-relaxed max-w-4xl">
            Hi, I'm Swastik Kumar Purohit, a Computer
            Science Engineering student passionate
            about Backend Development, Full Stack Web
            Development and Artificial Intelligence.

            I enjoy building scalable web
            applications, REST APIs, AI-powered
            products and modern user experiences.

            My focus is on creating impactful
            software solutions using Node.js,
            Express.js, MongoDB, Next.js and AI
            technologies.
          </p>

          <div className="flex gap-4 mt-8">

            <a
              href="https://github.com/Swastik-purohit-coder"
              target="_blank"
              className="px-6 py-3 rounded-xl bg-zinc-900 border border-zinc-700 hover:border-cyan-500"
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

          </div>
        </motion.div>

        {/* EDUCATION */}

        <section className="mb-16">

          <h2 className="text-3xl font-bold mb-6 text-cyan-400">
            Education
          </h2>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

            <h3 className="text-xl font-semibold">
              Government College of Engineering
              Kalahandi
            </h3>

            <p className="text-zinc-400 mt-2">
              B.Tech in Computer Science and
              Engineering
            </p>

            <p className="text-zinc-400">
              2024 - 2028
            </p>

            <p className="mt-4 text-cyan-400 font-semibold">
              CGPA: 8.5
            </p>

          </div>

        </section>

        {/* SKILLS */}

        <section className="mb-16">

          <h2 className="text-3xl font-bold mb-6 text-cyan-400">
            Technical Skills
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {Object.entries(skills).map(
              ([category, values]) => (
                <div
                  key={category}
                  className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
                >
                  <h3 className="text-xl font-semibold mb-4">
                    {category}
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {values.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20"
                      >
                        {skill}
                      </span>
                    ))}

                  </div>

                </div>
              )
            )}

          </div>

        </section>

        {/* INTERNSHIPS */}

        <section className="mb-16">

          <h2 className="text-3xl font-bold mb-6 text-cyan-400">
            Internship Experience
          </h2>

          <div className="space-y-6">

            {internships.map((internship) => (
              <div
                key={internship.company}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold">
                  {internship.role}
                </h3>

                <p className="text-cyan-400 mt-1">
                  {internship.company}
                </p>

                <p className="text-zinc-400 mt-2">
                  {internship.duration}
                </p>
              </div>
            ))}

          </div>

        </section>

        {/* ACHIEVEMENTS */}

        <section>

          <h2 className="text-3xl font-bold mb-6 text-cyan-400">
            Achievements & Hackathons
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {achievements.map((achievement) => (
              <div
                key={achievement.title}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6"
              >
                <h3 className="font-semibold mb-4">
                  {achievement.title}
                </h3>

                <a
                  href={achievement.github}
                  target="_blank"
                  className="inline-block px-4 py-2 bg-cyan-500 text-black rounded-xl font-semibold"
                >
                  View Project
                </a>
              </div>
            ))}

          </div>

        </section>

      </div>

    </div>
  );
}