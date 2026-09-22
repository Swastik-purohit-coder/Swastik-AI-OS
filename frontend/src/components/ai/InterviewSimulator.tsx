"use client";

import { useState } from "react";
import axios from "axios";

const domains = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "Backend Development",
  "Artificial Intelligence",
];

export default function InterviewSimulator() {
  const [domain, setDomain] = useState("Node.js");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const [loadingQuestion, setLoadingQuestion] = useState(false);
  const [loadingEvaluation, setLoadingEvaluation] = useState(false);

  const [result, setResult] = useState<any>(null);

  const generateQuestion = async () => {
    try {
      setLoadingQuestion(true);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await axios.post(
        `${apiUrl}/api/interview/question`,
        {
          domain,
        }
      );

      setQuestion(res.data.question);
      setResult(null);
      setAnswer("");
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingQuestion(false);
    }
  };

  const evaluateAnswer = async () => {
    try {
      setLoadingEvaluation(true);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const res = await axios.post(
        `${apiUrl}/api/interview/evaluate`,
        {
          domain,
          question,
          answer,
        }
      );

      setResult(res.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoadingEvaluation(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-5xl font-bold mb-10 text-center">
        AI Interview Simulator
      </h1>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">

        {/* LEFT PANEL */}

        <div className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500">
          <h2 className="text-xl font-bold mb-4">
            Select Domain
          </h2>

          <div className="flex flex-col gap-3">
            {domains.map((item) => (
              <button
                key={item}
                onClick={() => setDomain(item)}
                className={`p-3 rounded-lg transition ${
                  domain === item
                    ? "bg-cyan-500 text-black"
                    : "bg-zinc-800"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            onClick={generateQuestion}
            className="w-full mt-6 bg-cyan-500 text-black font-bold py-3 rounded-lg"
          >
            {loadingQuestion
              ? "Generating..."
              : "Generate Question"}
          </button>
        </div>

        {/* CENTER */}

        <div className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500">

          <h2 className="text-2xl font-bold mb-4">
            Interview Question
          </h2>

          <div className="min-h-[120px] bg-zinc-800 rounded-lg p-4">
            {question || "Generate a question first"}
          </div>

          <textarea
            placeholder="Type your answer..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="w-full mt-4 h-48 bg-zinc-800 p-4 rounded-lg outline-none"
          />

          <button
            onClick={evaluateAnswer}
            disabled={!question}
            className="w-full mt-4 bg-green-500 text-black font-bold py-3 rounded-lg"
          >
            {loadingEvaluation
              ? "Evaluating..."
              : "Submit Answer"}
          </button>
        </div>

        {/* RIGHT PANEL */}

        <div className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500">

          <h2 className="text-2xl font-bold mb-4">
            Feedback
          </h2>

          {!result ? (
            <p>No evaluation yet</p>
          ) : (
            <div className="space-y-5">

              <div className="bg-zinc-800 p-4 rounded-lg">
                <h3 className="font-bold mb-2">
                  Score
                </h3>

                <p className="text-4xl text-cyan-400">
                  {result.score}/10
                </p>
              </div>

              <div className="bg-zinc-800 p-4 rounded-lg">
                <h3 className="font-bold mb-2">
                  Strengths
                </h3>

                <ul>
                  {result.strengths?.map(
                    (item: string, index: number) => (
                      <li key={index}>✅ {item}</li>
                    )
                  )}
                </ul>
              </div>

              <div className="bg-zinc-800 p-4 rounded-lg">
                <h3 className="font-bold mb-2">
                  Weaknesses
                </h3>

                <ul>
                  {result.weaknesses?.map(
                    (item: string, index: number) => (
                      <li key={index}>❌ {item}</li>
                    )
                  )}
                </ul>
              </div>

              <div className="bg-zinc-800 p-4 rounded-lg">
                <h3 className="font-bold mb-2">
                  Suggestions
                </h3>

                <ul>
                  {result.suggestions?.map(
                    (item: string, index: number) => (
                      <li key={index}>💡 {item}</li>
                    )
                  )}
                </ul>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}