"use client";

import { useEffect, useState } from "react";
import { Command } from "cmdk";
import { useRouter } from "next/navigation";

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);

    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-start justify-center pt-32">
          <Command className="w-full max-w-xl rounded-2xl border border-cyan-500/20 bg-zinc-950 shadow-2xl">

            <Command.Input
              placeholder="Search anything..."
              className="w-full p-4 bg-transparent outline-none text-white border-b border-zinc-800"
            />

            <Command.List className="p-2">

              <Command.Item
                className="p-3 rounded-lg cursor-pointer hover:bg-zinc-800"
                onSelect={() => router.push("/")}
              >
                Home
              </Command.Item>

              <Command.Item
                className="p-3 rounded-lg cursor-pointer hover:bg-zinc-800"
                onSelect={() => router.push("/about")}
              >
                About
              </Command.Item>

              <Command.Item
                className="p-3 rounded-lg cursor-pointer hover:bg-zinc-800"
                onSelect={() => router.push("/skills")}
              >
                Skills
              </Command.Item>

              <Command.Item
                className="p-3 rounded-lg cursor-pointer hover:bg-zinc-800"
                onSelect={() => router.push("/projects")}
              >
                Projects
              </Command.Item>

              <Command.Item
                className="p-3 rounded-lg cursor-pointer hover:bg-zinc-800"
                onSelect={() => router.push("/recruiter")}
              >
                Recruiter Mode
              </Command.Item>

              <Command.Item
                className="p-3 rounded-lg cursor-pointer hover:bg-zinc-800"
                onSelect={() => router.push("/contact")}
              >
                Contact
              </Command.Item>

            </Command.List>

          </Command>
        </div>
      )}
    </>
  );
}