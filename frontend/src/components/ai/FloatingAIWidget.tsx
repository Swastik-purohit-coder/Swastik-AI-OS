"use client";

import { useState } from "react";
import AIChat from "./AIChat";

export default function FloatingAIWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[420px]">
          <AIChat />
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className="
          fixed
          bottom-6
          right-6
          z-50
          w-16
          h-16
          rounded-full
          bg-cyan-500
          text-black
          text-2xl
          shadow-lg
          hover:scale-110
          transition
        "
      >
        🤖
      </button>
    </>
  );
}