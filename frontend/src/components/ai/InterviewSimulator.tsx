"use client";

import { useState } from "react";
import axios from "axios";

const ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "AI/ML Developer",
];

const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
const INTERVIEW_TYPES = ["Technical", "HR", "Mixed"];
const QUESTION_COUNTS = [3, 5, 7, 10];

interface EvaluationResult {
  score: number;
  criteriaScores?: {
    technicalCorrectness: number;
    conceptualUnderstanding: number;
    communication: number;
    completeness: number;
    practicalExamples: number;
  };
  strengths: string[];
  weaknesses: string[];
  areasToImprove?: string[];
  suggestions: string[];
  improvedAnswer?: string;
}

interface FinalReport {
  overallScore: number;
  role: string;
  difficulty: string;
  interviewType: string;
  totalAnswered: number;
  questionWiseScores: Array<{
    questionNumber: number;
    question: string;
    score: number;
    strengths: string[];
    weaknesses: string[];
  }>;
  strongAnswers: string[];
  weakAreas: string[];
  improvedAnswers: Array<{
    questionNumber: number;
    question: string;
    improvedAnswer: string;
  }>;
  recommendedTopics: string[];
  finalAssessment: string;
}

export default function InterviewSimulator() {
  const [role, setRole] = useState("Full Stack Developer");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [interviewType, setInterviewType] = useState("Technical");
  const [questionCount, setQuestionCount] = useState(5);

  const [sessionId, setSessionId] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [nextQuestionBuffer, setNextQuestionBuffer] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLastQuestion, setIsLastQuestion] = useState(false);

  const [answer, setAnswer] = useState("");
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [report, setReport] = useState<FinalReport | null>(null);

  const [loadingStart, setLoadingStart] = useState(false);
  const [loadingEval, setLoadingEval] = useState(false);
  const [loadingReport, setLoadingReport] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  const startInterview = async () => {
    try {
      setErrorMsg("");
      setLoadingStart(true);
      setReport(null);
      setEvaluation(null);
      setNextQuestionBuffer(null);
      setAnswer("");

      const res = await axios.post(`${apiUrl}/api/interview/start`, {
        role,
        difficulty,
        interviewType,
        questionCount,
      });

      setSessionId(res.data.sessionId);
      setQuestion(res.data.question);
      setCurrentIndex(res.data.currentQuestionIndex || 0);
      setIsLastQuestion(questionCount === 1);
    } catch (error: any) {
      setErrorMsg(
        error?.response?.data?.message || "Failed to start interview session."
      );
    } finally {
      setLoadingStart(false);
    }
  };

  const submitAnswer = async () => {
    if (!sessionId) return;
    if (!answer.trim()) {
      setErrorMsg("Please type your answer before submitting.");
      return;
    }

    try {
      setErrorMsg("");
      setLoadingEval(true);

      const res = await axios.post(`${apiUrl}/api/interview/answer`, {
        sessionId,
        answer: answer.trim(),
      });

      setEvaluation(res.data.evaluation);
      setIsLastQuestion(Boolean(res.data.isLastQuestion));
      setNextQuestionBuffer(res.data.nextQuestion || null);
    } catch (error: any) {
      setErrorMsg(
        error?.response?.data?.message || "Failed to evaluate answer."
      );
    } finally {
      setLoadingEval(false);
    }
  };

  const handleNextQuestion = () => {
    if (!nextQuestionBuffer) return;
    setQuestion(nextQuestionBuffer);
    setNextQuestionBuffer(null);
    setCurrentIndex((prev) => prev + 1);
    setAnswer("");
    setEvaluation(null);
    setErrorMsg("");
  };

  const finishInterview = async () => {
    if (!sessionId) return;
    try {
      setErrorMsg("");
      setLoadingReport(true);
      const res = await axios.post(`${apiUrl}/api/interview/finish`, {
        sessionId,
      });
      setReport(res.data.report);
    } catch (error: any) {
      setErrorMsg(
        error?.response?.data?.message || "Failed to generate final report."
      );
    } finally {
      setLoadingReport(false);
    }
  };

  const resetInterview = () => {
    setSessionId(null);
    setQuestion("");
    setNextQuestionBuffer(null);
    setCurrentIndex(0);
    setIsLastQuestion(false);
    setAnswer("");
    setEvaluation(null);
    setReport(null);
    setErrorMsg("");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-8">
      <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
        AI Interview Simulator
      </h1>

      {errorMsg && (
        <div className="max-w-6xl mx-auto mb-6 bg-red-500/10 border border-red-500/40 text-red-300 px-4 py-3 rounded-xl text-sm">
          {errorMsg}
        </div>
      )}

      {report ? (
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm text-zinc-400">
                {report.role} • {report.difficulty} • {report.interviewType}
              </p>
              <h2 className="text-3xl font-bold mt-1">
                Overall Score:{" "}
                <span className="text-cyan-400">{report.overallScore}/100</span>
              </h2>
            </div>
            <button
              onClick={resetInterview}
              className="px-5 py-3 rounded-xl bg-cyan-500 text-black font-bold"
            >
              Start New Interview
            </button>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="text-xl font-bold text-cyan-400 mb-2">
              Final Assessment
            </h3>
            <p className="text-zinc-200 text-sm leading-relaxed">
              {report.finalAssessment}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
              <h3 className="text-lg font-bold text-green-400 mb-3">
                Strong Answers
              </h3>
              <ul className="space-y-2 text-sm text-zinc-200">
                {report.strongAnswers.map((item, i) => (
                  <li key={i}>✅ {item}</li>
                ))}
              </ul>
            </div>

            <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
              <h3 className="text-lg font-bold text-yellow-400 mb-3">
                Weak Areas
              </h3>
              <ul className="space-y-2 text-sm text-zinc-200">
                {report.weakAreas.map((item, i) => (
                  <li key={i}>⚠️ {item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="text-lg font-bold text-cyan-400 mb-3">
              Recommended Topics to Study
            </h3>
            <div className="flex flex-wrap gap-2">
              {report.recommendedTopics.map((topic, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 rounded-lg bg-zinc-800 border border-zinc-700 text-sm text-cyan-300"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 space-y-4">
            <h3 className="text-lg font-bold text-cyan-400">
              Question-wise Breakdown & Improved Answers
            </h3>
            {report.questionWiseScores.map((q, idx) => {
              const improved = report.improvedAnswers.find(
                (a) => a.questionNumber === q.questionNumber
              );
              return (
                <div
                  key={idx}
                  className="bg-zinc-800/80 p-4 rounded-xl border border-zinc-700 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm">
                      Q{q.questionNumber}: {q.question}
                    </p>
                    <span className="text-cyan-400 font-bold text-sm shrink-0">
                      {q.score}/10
                    </span>
                  </div>
                  {improved?.improvedAnswer && (
                    <p className="text-xs text-zinc-300 bg-zinc-900 p-3 rounded-lg">
                      <span className="text-cyan-400 font-semibold">
                        Improved Answer:{" "}
                      </span>
                      {improved.improvedAnswer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          {/* LEFT PANEL: CONFIGURATION */}
          <div className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500 space-y-5">
            <h2 className="text-xl font-bold">Interview Configuration</h2>

            <div>
              <label className="block text-xs uppercase text-zinc-400 mb-2">
                Role
              </label>
              <div className="flex flex-col gap-2">
                {ROLES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={Boolean(sessionId)}
                    onClick={() => setRole(item)}
                    className={`p-2.5 rounded-lg text-sm text-left transition ${
                      role === item
                        ? "bg-cyan-500 text-black font-semibold"
                        : "bg-zinc-800 text-zinc-200"
                    } disabled:opacity-60`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase text-zinc-400 mb-2">
                Difficulty
              </label>
              <div className="grid grid-cols-3 gap-2">
                {DIFFICULTIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={Boolean(sessionId)}
                    onClick={() => setDifficulty(item)}
                    className={`p-2 rounded-lg text-xs transition ${
                      difficulty === item
                        ? "bg-cyan-500 text-black font-semibold"
                        : "bg-zinc-800 text-zinc-200"
                    } disabled:opacity-60`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase text-zinc-400 mb-2">
                Interview Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {INTERVIEW_TYPES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={Boolean(sessionId)}
                    onClick={() => setInterviewType(item)}
                    className={`p-2 rounded-lg text-xs transition ${
                      interviewType === item
                        ? "bg-cyan-500 text-black font-semibold"
                        : "bg-zinc-800 text-zinc-200"
                    } disabled:opacity-60`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase text-zinc-400 mb-2">
                Questions
              </label>
              <div className="grid grid-cols-4 gap-2">
                {QUESTION_COUNTS.map((count) => (
                  <button
                    key={count}
                    type="button"
                    disabled={Boolean(sessionId)}
                    onClick={() => setQuestionCount(count)}
                    className={`p-2 rounded-lg text-xs transition ${
                      questionCount === count
                        ? "bg-cyan-500 text-black font-semibold"
                        : "bg-zinc-800 text-zinc-200"
                    } disabled:opacity-60`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            {!sessionId ? (
              <button
                type="button"
                onClick={startInterview}
                disabled={loadingStart}
                className="w-full bg-cyan-500 text-black font-bold py-3 rounded-lg disabled:opacity-60"
              >
                {loadingStart ? "Starting Interview..." : "Start Interview"}
              </button>
            ) : (
              <button
                type="button"
                onClick={resetInterview}
                className="w-full bg-zinc-800 border border-zinc-700 text-zinc-200 font-semibold py-2.5 rounded-lg"
              >
                Reset Session
              </button>
            )}
          </div>

          {/* CENTER PANEL: QUESTION & ANSWER */}
          <div className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Interview Question</h2>
              {sessionId && (
                <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 font-semibold">
                  Question {currentIndex + 1} of {questionCount}
                </span>
              )}
            </div>

            <div className="min-h-[120px] bg-zinc-800 rounded-lg p-4 text-sm leading-relaxed">
              {question || "Configure your interview and click Start Interview."}
            </div>

            <textarea
              placeholder="Type your answer..."
              value={answer}
              disabled={!sessionId || Boolean(evaluation)}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full mt-4 h-48 bg-zinc-800 p-4 rounded-lg outline-none text-sm disabled:opacity-60"
            />

            {!evaluation ? (
              <button
                type="button"
                onClick={submitAnswer}
                disabled={!sessionId || loadingEval || !answer.trim()}
                className="w-full mt-4 bg-green-500 text-black font-bold py-3 rounded-lg disabled:opacity-50"
              >
                {loadingEval ? "Evaluating..." : "Submit Answer"}
              </button>
            ) : !isLastQuestion && nextQuestionBuffer ? (
              <button
                type="button"
                onClick={handleNextQuestion}
                className="w-full mt-4 bg-cyan-500 text-black font-bold py-3 rounded-lg"
              >
                Next Question →
              </button>
            ) : (
              <button
                type="button"
                onClick={finishInterview}
                disabled={loadingReport}
                className="w-full mt-4 bg-cyan-500 text-black font-bold py-3 rounded-lg disabled:opacity-60"
              >
                {loadingReport
                  ? "Generating Final Report..."
                  : "Finish & View Final Report"}
              </button>
            )}
          </div>

          {/* RIGHT PANEL: FEEDBACK */}
          <div className="bg-zinc-900 p-6 rounded-2xl border border-cyan-500">
            <h2 className="text-2xl font-bold mb-4">Feedback</h2>

            {!evaluation ? (
              <p className="text-sm text-zinc-400">
                Submit your answer to see detailed AI feedback before moving on.
              </p>
            ) : (
              <div className="space-y-4 text-sm">
                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h3 className="font-bold mb-1">Score</h3>
                  <p className="text-4xl text-cyan-400 font-bold">
                    {evaluation.score}/10
                  </p>
                </div>

                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h3 className="font-bold mb-2 text-green-400">Strengths</h3>
                  <ul className="space-y-1">
                    {evaluation.strengths?.map((item, index) => (
                      <li key={index}>✅ {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h3 className="font-bold mb-2 text-red-400">Weaknesses</h3>
                  <ul className="space-y-1">
                    {evaluation.weaknesses?.map((item, index) => (
                      <li key={index}>❌ {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-zinc-800 p-4 rounded-lg">
                  <h3 className="font-bold mb-2 text-cyan-400">Suggestions</h3>
                  <ul className="space-y-1">
                    {evaluation.suggestions?.map((item, index) => (
                      <li key={index}>💡 {item}</li>
                    ))}
                  </ul>
                </div>

                {evaluation.improvedAnswer && (
                  <div className="bg-zinc-800 p-4 rounded-lg">
                    <h3 className="font-bold mb-1 text-cyan-400">
                      Sample Improved Answer
                    </h3>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {evaluation.improvedAnswer}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
