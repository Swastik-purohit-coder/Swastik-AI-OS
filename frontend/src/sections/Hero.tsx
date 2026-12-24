"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import AIOrb from "@/components/three/AIOrb";
import Link from "next/link";

export default function Hero() {
const stats = [
{
title: "Projects",
value: "8",
},
{
title: "Internships",
value: "4",
},
{
title: "Hackathons",
value: "3",
},
{
title: "AI Features",
value: "6",
},
];

return ( <section className="w-full">


  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">

    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
    >

      <p className="text-cyan-400 text-sm tracking-widest mb-3">
        SYSTEM STATUS : ONLINE
      </p>

      <div className="flex gap-2 flex-wrap mb-5">

        <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
          Gemini Active
        </span>

        <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
          MongoDB Connected
        </span>

        <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
          AI Ready
        </span>

      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-5">
        Welcome to
        <span className="block text-cyan-400">
          Swastik AI OS
        </span>
      </h1>

      <div className="text-zinc-400 text-2xl mb-8">

        <TypeAnimation
          sequence={[
            "Backend Developer",
            2000,
            "AI Engineer",
            2000,
            "Full Stack Developer",
            2000,
            "Hackathon Winner",
            2000,
          ]}
          repeat={Infinity}
        />

      </div>

      <div className="flex flex-col sm:flex-row gap-4">

        <Link
          href="/projects"
          className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition"
        >
          Explore Projects
        </Link>

       <a
  href="/resume/Swastik%20Kumar%20Purohit%20Resume.pdf"
  download="Swastik Kumar Purohit Resume.pdf"
  className="
    px-6 py-3
    rounded-xl
    border border-cyan-500
    text-cyan-400
    hover:bg-cyan-500/10
    transition
  "
>
  Download Resume
</a>

      </div>

      <div className="mt-8 bg-zinc-900 border border-zinc-800 rounded-2xl p-5">

        <h3 className="text-cyan-400 font-semibold">
          Current Mission
        </h3>

        <p className="text-zinc-400 mt-2">
          Building AI-powered applications,
          backend systems and scalable products.
        </p>

      </div>

    </motion.div>

 <motion.div
  initial={{ opacity: 0, scale: 0.7 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1 }}
  className="relative overflow-hidden"
>
  <AIOrb />
</motion.div>

  </div>

  <div className="grid md:grid-cols-4 gap-6">

    {stats.map((card, index) => (
      <motion.div
        key={card.title}
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: index * 0.15,
        }}
        whileHover={{
          scale: 1.05,
        }}
        className="
          rounded-2xl
          border
          border-cyan-500/20
          bg-zinc-900
          p-6
          shadow-lg
          hover:shadow-cyan-500/30
          hover:border-cyan-400
          transition-all
        "
      >
        <h3 className="text-cyan-400 text-lg">
          {card.title}
        </h3>

        <p className="text-5xl font-bold mt-4">
          {card.value}
        </p>
      </motion.div>
    ))}

  </div>

</section>

);
}
