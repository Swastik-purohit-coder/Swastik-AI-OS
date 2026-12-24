const crypto = require("crypto");
const { callGroqChat, callGroqJSON } = require("./groqService");

const ALLOWED_ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "AI/ML Developer",
];

const ALLOWED_DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];
const ALLOWED_TYPES = ["Technical", "HR", "Mixed"];

// In-memory interview session store with 2-hour TTL
const SESSION_TTL_MS = 2 * 60 * 60 * 1000;
const interviewSessions = new Map();

function pruneExpiredSessions() {
  const now = Date.now();
  for (const [id, session] of interviewSessions.entries()) {
    if (now - session.updatedAt > SESSION_TTL_MS) {
      interviewSessions.delete(id);
    }
  }
}

function normalizeConfig({ role, difficulty, interviewType, questionCount } = {}) {
  const safeRole = ALLOWED_ROLES.includes(role) ? role : "Full Stack Developer";
  const safeDifficulty = ALLOWED_DIFFICULTIES.includes(difficulty) ? difficulty : "Intermediate";
  const safeType = ALLOWED_TYPES.includes(interviewType) ? interviewType : "Technical";
  const parsedCount = Number.parseInt(questionCount, 10);
  const safeCount = Number.isFinite(parsedCount)
    ? Math.min(Math.max(parsedCount, 1), 10)
    : 5;

  return {
    role: safeRole,
    difficulty: safeDifficulty,
    interviewType: safeType,
    questionCount: safeCount,
  };
}

async function generateInterviewQuestion({
  role,
  difficulty = "Intermediate",
  interviewType = "Technical",
  previousQuestions = [],
  questionNumber = 1,
  totalQuestions = 5,
}) {
  const systemPrompt = `You are a senior interviewer conducting a structured ${interviewType} interview for a ${role} position at ${difficulty} difficulty.
Return ONLY the interview question text itself—no numbering, no preamble, no answer, and no extra commentary.`;

  const previousContext = previousQuestions.length > 0
    ? `Already asked questions (do NOT repeat or paraphrase these):\n${previousQuestions.map((q, i) => `${i + 1}. ${q}`).join("\n")}\n\n`
    : "";

  const userMessage = `${previousContext}Generate question ${questionNumber} of ${totalQuestions} for a ${difficulty}-level ${interviewType} interview for a ${role} role.
Make it realistic, specific, and appropriate for ${difficulty} level.`;

  return callGroqChat({
    systemPrompt,
    userMessage,
  });
}

async function evaluateInterviewAnswer({
  role = "Full Stack Developer",
  difficulty = "Intermediate",
  interviewType = "Technical",
  question,
  answer,
}) {
  const systemPrompt = `You are a senior technical and HR interviewer evaluating a candidate's response.
Evaluate fairly on:
1. Technical correctness
2. Conceptual understanding
3. Communication clarity
4. Completeness
5. Practical examples
6. Areas requiring improvement

Return ONLY valid JSON matching this exact schema:
{
  "score": 0,
  "criteriaScores": {
    "technicalCorrectness": 0,
    "conceptualUnderstanding": 0,
    "communication": 0,
    "completeness": 0,
    "practicalExamples": 0
  },
  "strengths": ["string"],
  "weaknesses": ["string"],
  "areasToImprove": ["string"],
  "suggestions": ["string"],
  "improvedAnswer": "string"
}
All scores must be integers from 0 to 10.`;

  const userMessage = `Role: ${role}
Difficulty: ${difficulty}
Interview Type: ${interviewType}

Question:
${question}

Candidate Answer:
${answer}`;

  const result = await callGroqJSON({
    systemPrompt,
    userMessage,
    temperature: 0.25,
    maxTokens: 1600,
  });

  const clamp10 = (v) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return 0;
    return Math.min(10, Math.max(0, Math.round(n)));
  };

  return {
    score: clamp10(result.score),
    criteriaScores: {
      technicalCorrectness: clamp10(result.criteriaScores?.technicalCorrectness),
      conceptualUnderstanding: clamp10(result.criteriaScores?.conceptualUnderstanding),
      communication: clamp10(result.criteriaScores?.communication),
      completeness: clamp10(result.criteriaScores?.completeness),
      practicalExamples: clamp10(result.criteriaScores?.practicalExamples),
    },
    strengths: Array.isArray(result.strengths) ? result.strengths : [],
    weaknesses: Array.isArray(result.weaknesses) ? result.weaknesses : [],
    areasToImprove: Array.isArray(result.areasToImprove) ? result.areasToImprove : [],
    suggestions: Array.isArray(result.suggestions) ? result.suggestions : [],
    improvedAnswer: typeof result.improvedAnswer === "string" ? result.improvedAnswer : "",
  };
}

async function startInterviewSession(configInput) {
  pruneExpiredSessions();
  const config = normalizeConfig(configInput);

  const firstQuestion = await generateInterviewQuestion({
    ...config,
    previousQuestions: [],
    questionNumber: 1,
    totalQuestions: config.questionCount,
  });

  const sessionId = crypto.randomUUID();
  const session = {
    sessionId,
    ...config,
    questions: [firstQuestion],
    evaluations: [],
    currentIndex: 0,
    completed: false,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };

  interviewSessions.set(sessionId, session);

  return {
    sessionId,
    ...config,
    currentQuestionIndex: 0,
    question: firstQuestion,
  };
}

async function submitSessionAnswer({ sessionId, answer }) {
  pruneExpiredSessions();
  const session = interviewSessions.get(sessionId);

  if (!session) {
    const err = new Error("Interview session not found or expired. Please start a new interview.");
    err.httpStatus = 404;
    err.code = "INTERVIEW_SESSION_NOT_FOUND";
    throw err;
  }

  if (session.completed) {
    const err = new Error("This interview session is already completed.");
    err.httpStatus = 400;
    err.code = "INTERVIEW_ALREADY_COMPLETED";
    throw err;
  }

  const currentQuestion = session.questions[session.currentIndex];
  const evaluation = await evaluateInterviewAnswer({
    role: session.role,
    difficulty: session.difficulty,
    interviewType: session.interviewType,
    question: currentQuestion,
    answer,
  });

  session.evaluations[session.currentIndex] = {
    questionNumber: session.currentIndex + 1,
    question: currentQuestion,
    answer,
    ...evaluation,
  };

  const isLastQuestion = session.currentIndex + 1 >= session.questionCount;
  let nextQuestion = null;

  if (!isLastQuestion) {
    session.currentIndex += 1;
    nextQuestion = await generateInterviewQuestion({
      role: session.role,
      difficulty: session.difficulty,
      interviewType: session.interviewType,
      previousQuestions: session.questions,
      questionNumber: session.currentIndex + 1,
      totalQuestions: session.questionCount,
    });
    session.questions[session.currentIndex] = nextQuestion;
  } else {
    session.completed = true;
  }

  session.updatedAt = Date.now();

  return {
    sessionId,
    evaluatedQuestionIndex: isLastQuestion ? session.currentIndex : session.currentIndex - 1,
    evaluation,
    isLastQuestion,
    nextQuestion,
    currentQuestionIndex: session.currentIndex,
    questionCount: session.questionCount,
  };
}

async function finishInterviewSession({ sessionId }) {
  pruneExpiredSessions();
  const session = interviewSessions.get(sessionId);

  if (!session) {
    const err = new Error("Interview session not found or expired. Please start a new interview.");
    err.httpStatus = 404;
    err.code = "INTERVIEW_SESSION_NOT_FOUND";
    throw err;
  }

  if (session.evaluations.length === 0) {
    const err = new Error("No answered questions found for this interview session.");
    err.httpStatus = 400;
    err.code = "INTERVIEW_NO_ANSWERS";
    throw err;
  }

  session.completed = true;
  session.updatedAt = Date.now();

  const avgOutOf10 =
    session.evaluations.reduce((sum, item) => sum + (item.score || 0), 0) /
    session.evaluations.length;
  const computedOverallScore = Math.round(avgOutOf10 * 10);

  const systemPrompt = `You are a lead technical recruiter generating a final interview report.
Return ONLY valid JSON matching this exact schema:
{
  "overallScore": 0,
  "strongAnswers": ["string"],
  "weakAreas": ["string"],
  "recommendedTopics": ["string"],
  "finalAssessment": "string"
}`;

  const summaryPayload = session.evaluations.map((e) => ({
    questionNumber: e.questionNumber,
    question: e.question,
    scoreOutOf10: e.score,
    strengths: e.strengths,
    weaknesses: e.weaknesses,
  }));

  const userMessage = `Role: ${session.role}
Difficulty: ${session.difficulty}
Interview Type: ${session.interviewType}
Computed Average Score (0-100): ${computedOverallScore}

Question-by-Question Evaluations:
${JSON.stringify(summaryPayload, null, 2)}`;

  const aiReport = await callGroqJSON({
    systemPrompt,
    userMessage,
    temperature: 0.25,
    maxTokens: 1600,
  });

  const overallScore = Number.isFinite(Number(aiReport.overallScore))
    ? Math.min(100, Math.max(0, Math.round(Number(aiReport.overallScore))))
    : computedOverallScore;

  return {
    overallScore,
    role: session.role,
    difficulty: session.difficulty,
    interviewType: session.interviewType,
    totalAnswered: session.evaluations.length,
    questionWiseScores: session.evaluations.map((e) => ({
      questionNumber: e.questionNumber,
      question: e.question,
      score: e.score,
      strengths: e.strengths,
      weaknesses: e.weaknesses,
    })),
    strongAnswers: Array.isArray(aiReport.strongAnswers) ? aiReport.strongAnswers : [],
    weakAreas: Array.isArray(aiReport.weakAreas) ? aiReport.weakAreas : [],
    improvedAnswers: session.evaluations.map((e) => ({
      questionNumber: e.questionNumber,
      question: e.question,
      improvedAnswer: e.improvedAnswer,
    })),
    recommendedTopics: Array.isArray(aiReport.recommendedTopics) ? aiReport.recommendedTopics : [],
    finalAssessment: typeof aiReport.finalAssessment === "string" ? aiReport.finalAssessment : "",
  };
}

module.exports = {
  ALLOWED_ROLES,
  ALLOWED_DIFFICULTIES,
  ALLOWED_TYPES,
  generateInterviewQuestion,
  evaluateInterviewAnswer,
  startInterviewSession,
  submitSessionAnswer,
  finishInterviewSession,
};
