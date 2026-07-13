"use client";

import { useState } from "react";
import AIChat from "./AIChat";

export default function FloatingAIWidget() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && (
        <div
          className="
            fixed
            bottom-24
            left-3
            right-3
            z-50
            h-[70vh]
            max-h-[calc(100vh-7rem)]
            w-auto
            sm:left-auto
            sm:right-6
            sm:h-[75vh]
            sm:w-105
            md:h-[650px]
          "
        >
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
          w-14
          h-14
          sm:w-16
          sm:h-16
          rounded-full
          bg-cyan-500
          text-black
          text-xl
          sm:text-2xl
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