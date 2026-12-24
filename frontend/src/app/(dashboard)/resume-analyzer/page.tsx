"use client";

import { useState } from "react";
import axios from "axios";

const TARGET_ROLES = [
  "Full Stack Developer",
  "Backend Developer",
  "Frontend Developer",
  "AI/ML Developer",
  "Software Engineer",
];

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [targetRole, setTargetRole] = useState("Full Stack Developer");
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleFileChange = (selected: File | null) => {
    setErrorMsg("");
    if (!selected) {
      setFile(null);
      return;
    }

    if (selected.type !== "application/pdf" && !selected.name.toLowerCase().endsWith(".pdf")) {
      setErrorMsg("Please select a valid PDF file.");
      setFile(null);
      return;
    }

    if (selected.size > MAX_FILE_SIZE_BYTES) {
      setErrorMsg("PDF file size must be 5 MB or smaller.");
      setFile(null);
      return;
    }

    setFile(selected);
  };

  const analyzeResume = async () => {
    if (!file) {
      setErrorMsg("Please select a PDF resume first.");
      return;
    }

    try {
      setErrorMsg("");
      setLoading(true);
      setResult(null);

      const formData = new FormData();
      formData.append("resume", file);
      formData.append("targetRole", targetRole);
      if (jobDescription.trim()) {
        formData.append("jobDescription", jobDescription.trim());
      }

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
      setErrorMsg(
        error?.response?.data?.message ||
          "Failed to analyze resume. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-8">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
        AI Resume Analyzer
      </h1>

      <div className="max-w-5xl mx-auto space-y-6">
        <div className="bg-zinc-900 border border-cyan-500 rounded-2xl p-6 space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase text-zinc-400 mb-2">
                Upload Resume (PDF, max 5 MB)
              </label>
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
                className="block w-full text-sm text-zinc-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-zinc-800 file:text-cyan-400 hover:file:bg-zinc-700"
              />
            </div>

            <div>
              <label className="block text-xs uppercase text-zinc-400 mb-2">
                Target Job Role
              </label>
              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-500"
              >
                {TARGET_ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase text-zinc-400 mb-2">
              Job Description (Optional — for keyword & role match comparison)
            </label>
            <textarea
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste a job description to compare your resume against..."
              className="w-full bg-zinc-800 border border-zinc-700 rounded-lg p-3 text-sm text-white outline-none focus:border-cyan-500"
            />
          </div>

          {errorMsg && (
            <div className="bg-red-500/10 border border-red-500/40 text-red-300 px-4 py-3 rounded-xl text-sm">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            onClick={analyzeResume}
            disabled={loading || !file}
            className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold disabled:opacity-60"
          >
            {loading ? "Analyzing Resume..." : "Analyze Resume"}
          </button>
        </div>

        {result && (
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <p className="text-xs uppercase text-zinc-400">Overall Resume Score</p>
                <h2 className="text-4xl font-bold text-cyan-400 mt-1">
                  {result.score}/100
                </h2>
                {result.professionalSummary && (
                  <p className="text-sm text-zinc-300 mt-3">
                    {result.professionalSummary}
                  </p>
                )}
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <p className="text-xs uppercase text-zinc-400">ATS Compatibility</p>
                <h2 className="text-4xl font-bold text-cyan-400 mt-1">
                  {result.atsCompatibility?.score ?? result.score}/100
                </h2>
                {result.atsCompatibility?.summary && (
                  <p className="text-sm text-zinc-300 mt-3">
                    {result.atsCompatibility.summary}
                  </p>
                )}
              </div>
            </div>

            {result.jobDescriptionMatch?.provided && (
              <div className="bg-zinc-900 p-6 rounded-xl border border-cyan-500/40 space-y-2">
                <h3 className="font-bold text-cyan-400">
                  Job Description Match: {result.jobDescriptionMatch.matchScore}/100
                </h3>
                <p className="text-sm text-zinc-300">
                  {result.jobDescriptionMatch.summary}
                </p>
                {result.jobDescriptionMatch.missingFromJD?.length > 0 && (
                  <p className="text-xs text-red-300">
                    Missing from JD: {result.jobDescriptionMatch.missingFromJD.join(", ")}
                  </p>
                )}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <h3 className="font-bold mb-2 text-cyan-400">Detected Skills</h3>
                <div className="space-y-1 text-sm">
                  {result.skills?.map((skill: string, i: number) => (
                    <p key={i}>✅ {skill}</p>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <h3 className="font-bold mb-2 text-red-400">
                  Missing Skills & Keywords ({result.targetRole})
                </h3>
                <div className="space-y-1 text-sm">
                  {result.missingSkills?.map((skill: string, i: number) => (
                    <p key={`ms-${i}`}>❌ {skill}</p>
                  ))}
                  {result.missingKeywords?.map((kw: string, i: number) => (
                    <p key={`mk-${i}`} className="text-zinc-300">
                      🔑 {kw}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {result.sectionAnalysis && (
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-3">
                <h3 className="font-bold text-cyan-400">Section-wise Analysis</h3>
                <div className="grid md:grid-cols-2 gap-3 text-sm text-zinc-300">
                  <p><strong className="text-white">Education:</strong> {result.sectionAnalysis.education}</p>
                  <p><strong className="text-white">Work Experience:</strong> {result.sectionAnalysis.workExperience}</p>
                  <p><strong className="text-white">Internships:</strong> {result.sectionAnalysis.internships}</p>
                  <p><strong className="text-white">Projects:</strong> {result.sectionAnalysis.projects}</p>
                  <p><strong className="text-white">Achievements:</strong> {result.sectionAnalysis.achievements}</p>
                </div>
                {(result.formattingAndReadability || result.grammarAndWritingQuality) && (
                  <div className="pt-2 border-t border-zinc-800 text-sm text-zinc-300 space-y-1">
                    {result.formattingAndReadability && (
                      <p><strong className="text-white">Formatting & Readability:</strong> {result.formattingAndReadability}</p>
                    )}
                    {result.grammarAndWritingQuality && (
                      <p><strong className="text-white">Grammar & Writing:</strong> {result.grammarAndWritingQuality}</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {result.weakBulletImprovements?.length > 0 && (
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 space-y-3">
                <h3 className="font-bold text-cyan-400">
                  Weak Bullet Point Improvements
                </h3>
                {result.weakBulletImprovements.map((b: any, i: number) => (
                  <div key={i} className="bg-zinc-800 p-4 rounded-lg text-sm space-y-1">
                    <p className="text-red-300">Before: {b.original}</p>
                    <p className="text-green-300">After: {b.improved}</p>
                    {b.reason && <p className="text-xs text-zinc-400">{b.reason}</p>}
                  </div>
                ))}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <h3 className="font-bold mb-2 text-green-400">Strengths</h3>
                <div className="space-y-1 text-sm">
                  {result.strengths?.map((item: string, i: number) => (
                    <p key={i}>✅ {item}</p>
                  ))}
                </div>
              </div>

              <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
                <h3 className="font-bold mb-2 text-yellow-400">Weaknesses</h3>
                <div className="space-y-1 text-sm">
                  {result.weaknesses?.map((item: string, i: number) => (
                    <p key={i}>⚠️ {item}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800">
              <h3 className="font-bold mb-2 text-cyan-400">Suggestions</h3>
              <div className="space-y-1 text-sm">
                {result.suggestions?.map((item: string, i: number) => (
                  <p key={i}>💡 {item}</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
