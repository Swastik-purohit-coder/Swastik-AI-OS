"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);
    setError("");

    try {
      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,

            name: form.name,
            email: form.email,
            subject: form.subject,
            message: form.message,

            from_name: "Swastik AI OS Portfolio",
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setSuccess(true);

        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setError(result.message || "Failed to send message.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="w-full max-w-3xl bg-zinc-900 border border-cyan-500/30 rounded-3xl p-8 shadow-2xl"
      >
        <h1 className="text-5xl font-bold text-cyan-400 mb-3">
          Contact Me
        </h1>

        <p className="text-zinc-400 mb-8">
          Let's build something amazing together.
        </p>

        {success && (
          <div className="bg-green-500/20 border border-green-500 text-green-300 p-4 rounded-xl mb-6">
            ✅ Message sent successfully! I'll get back to you soon.
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl bg-zinc-800"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl bg-zinc-800"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            value={form.subject}
            onChange={(e) =>
              setForm({
                ...form,
                subject: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl bg-zinc-800"
            required
          />

          <textarea
            rows={6}
            placeholder="Message"
            value={form.message}
            onChange={(e) =>
              setForm({
                ...form,
                message: e.target.value,
              })
            }
            className="w-full p-4 rounded-xl bg-zinc-800"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-cyan-500 hover:bg-cyan-400 transition text-black font-bold py-4 rounded-xl disabled:opacity-60"
          >
            {loading
              ? "Sending..."
              : "Send Message"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}