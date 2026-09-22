"use client";

import { useState } from "react";
import axios from "axios";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const analyzeResume = async () => {
    if (!file) {
      alert("Please select a PDF resume first.");
      return;
    }

    try {
      setLoading(true);
      setResult(null);

      const formData = new FormData();
      formData.append("resume", file);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await axios.post(
        `${apiUrl}/api/resume-analyzer/analyze`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setResult(res.data);
    } catch (error: any) {
      console.error("Resume Analyzer Error:", error);

      alert(
        error?.response?.data?.message ||
          "Failed to analyze resume."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-5xl font-bold text-center mb-10">
        AI Resume Analyzer
      </h1>

      <div className="max-w-5xl mx-auto">
        <div className="bg-zinc-900 border border-cyan-500 rounded-2xl p-6">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) =>
              setFile(e.target.files?.[0] || null)
            }
          />

          <button
            onClick={analyzeResume}
            disabled={loading}
            className="mt-4 bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold disabled:opacity-60"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>

        {result && (
          <div className="mt-8 space-y-4">
            <div className="bg-zinc-900 p-6 rounded-xl">
              <h2 className="text-3xl font-bold">
                ATS Score: {result.score}/100
              </h2>
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl">
              <h3 className="font-bold mb-2 text-cyan-400">
                Skills
              </h3>

              {result.skills?.map(
                (skill: string, i: number) => (
                  <p key={i}>✅ {skill}</p>
                )
              )}
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl">
              <h3 className="font-bold mb-2 text-red-400">
                Missing Skills
              </h3>

              {result.missingSkills?.map(
                (skill: string, i: number) => (
                  <p key={i}>❌ {skill}</p>
                )
              )}
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl">
              <h3 className="font-bold mb-2 text-green-400">
                Strengths
              </h3>

              {result.strengths?.map(
                (item: string, i: number) => (
                  <p key={i}>✅ {item}</p>
                )
              )}
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl">
              <h3 className="font-bold mb-2 text-yellow-400">
                Weaknesses
              </h3>

              {result.weaknesses?.map(
                (item: string, i: number) => (
                  <p key={i}>⚠️ {item}</p>
                )
              )}
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl">
              <h3 className="font-bold mb-2 text-cyan-400">
                Suggestions
              </h3>

              {result.suggestions?.map(
                (item: string, i: number) => (
                  <p key={i}>💡 {item}</p>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}