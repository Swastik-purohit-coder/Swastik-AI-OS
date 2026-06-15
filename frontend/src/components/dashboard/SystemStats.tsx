"use client";

import { useEffect, useState } from "react";

export default function SystemStats() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString()
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: "Projects",
      value: "8+",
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
      title: "AI Modules",
      value: "6",
    },
  ];

  return (
    <div className="space-y-6">

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">

        <h2 className="text-cyan-400 text-xl font-bold mb-4">
          System Status
        </h2>

        <div className="space-y-2">

          <p>
            AI Core :
            <span className="text-green-400 ml-2">
              ONLINE
            </span>
          </p>

          <p>
            Database :
            <span className="text-green-400 ml-2">
              CONNECTED
            </span>
          </p>

          <p>
            Gemini :
            <span className="text-green-400 ml-2">
              ACTIVE
            </span>
          </p>

          <p>
            Time :
            <span className="text-cyan-400 ml-2">
              {time}
            </span>
          </p>

        </div>

      </div>

      <div className="grid md:grid-cols-4 gap-4">

        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-5"
          >

            <h3 className="text-cyan-400">
              {item.title}
            </h3>

            <p className="text-3xl font-bold mt-2">
              {item.value}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}