const Groq = require("groq-sdk");

const DEFAULT_GROQ_MODEL = "openai/gpt-oss-120b";
const DEFAULT_TIMEOUT_MS = 25000;

/**
 * Custom error class to distinguish Groq API failure modes safely
 */
class GroqServiceError extends Error {
  constructor(message, { code, httpStatus = 502, upstreamStatus = null } = {}) {
    super(message);
    this.name = "GroqServiceError";
    this.code = code;
    this.httpStatus = httpStatus;
    this.upstreamStatus = upstreamStatus;
  }
}

function getGroqConfig() {
  const apiKey = (process.env.GROQ_API_KEY || "").trim();
  const model = (process.env.GROQ_MODEL || DEFAULT_GROQ_MODEL).trim() || DEFAULT_GROQ_MODEL;
  const parsedTimeout = Number.parseInt(process.env.GROQ_TIMEOUT_MS || "", 10);
  const timeoutMs = Number.isFinite(parsedTimeout) && parsedTimeout > 0 ? parsedTimeout : DEFAULT_TIMEOUT_MS;

  return { apiKey, model, timeoutMs };
}

function mapHistoryToMessages(conversationHistory = []) {
  if (!Array.isArray(conversationHistory)) return [];

  return conversationHistory
    .slice(-6)
    .map((entry) => {
      const content = typeof entry?.text === "string"
        ? entry.text.trim()
        : typeof entry?.content === "string"
          ? entry.content.trim()
          : "";

      if (!content) return null;

      const rawRole = String(entry?.role || "").toLowerCase();
      const role = rawRole === "assistant" || rawRole === "ai" ? "assistant" : "user";
      return { role, content };
    })
    .filter(Boolean);
}

function classifyGroqError(error, model) {
  if (error instanceof GroqServiceError) {
    return error;
  }

  const status = error?.status ?? error?.statusCode ?? null;
  const rawMessage = String(error?.message || "Unknown Groq API error");
  const lower = rawMessage.toLowerCase();

  if (error?.name === "AbortError" || error?.name === "APIConnectionTimeoutError" || lower.includes("timed out") || lower.includes("timeout")) {
    console.error(`⏰ [Groq Timeout] Request to model "${model}" timed out.`);
    return new GroqServiceError("AI service request timed out.", {
      code: "GROQ_TIMEOUT",
      httpStatus: 504,
      upstreamStatus: status,
    });
  }

  if (status === 401 || status === 403 || lower.includes("invalid api key") || lower.includes("authentication")) {
    console.error(`❌ [Groq Auth Error] Invalid or unauthorized API key (HTTP ${status || "auth"}).`);
    return new GroqServiceError("AI service authentication failed.", {
      code: "GROQ_AUTH_ERROR",
      httpStatus: 502,
      upstreamStatus: status,
    });
  }

  if (lower.includes("quota") || lower.includes("billing") || lower.includes("credit") || status === 402) {
    console.error(`❌ [Groq Quota Error] Insufficient quota or billing restriction (HTTP ${status || 402}).`);
    return new GroqServiceError("AI service quota or billing limit reached.", {
      code: "GROQ_QUOTA_ERROR",
      httpStatus: 502,
      upstreamStatus: status,
    });
  }

  if (status === 429 || lower.includes("rate limit")) {
    console.error("⚠️ [Groq Rate Limit] Upstream Groq rate limit reached (HTTP 429).");
    return new GroqServiceError("AI service is currently rate-limited. Please try again shortly.", {
      code: "GROQ_RATE_LIMIT",
      httpStatus: 429,
      upstreamStatus: 429,
    });
  }

  if (
    status === 404 ||
    lower.includes("model_not_found") ||
    lower.includes("model not found") ||
    lower.includes("does not exist") ||
    lower.includes("decommissioned")
  ) {
    console.error(`❌ [Groq Model Error] Configured model "${model}" is unavailable or unsupported (HTTP ${status || 404}).`);
    return new GroqServiceError("Configured AI model is unavailable.", {
      code: "GROQ_MODEL_ERROR",
      httpStatus: 502,
      upstreamStatus: status,
    });
  }

  if (
    error?.name === "APIConnectionError" ||
    lower.includes("econnrefused") ||
    lower.includes("enotfound") ||
    lower.includes("fetch failed") ||
    lower.includes("network")
  ) {
    console.error(`❌ [Groq Network Error] Failed to reach Groq API: ${rawMessage}`);
    return new GroqServiceError("Network error communicating with AI service.", {
      code: "GROQ_NETWORK_ERROR",
      httpStatus: 502,
      upstreamStatus: status,
    });
  }

  console.error(`❌ [Groq Provider Error] HTTP ${status || "unknown"}: ${rawMessage}`);
  return new GroqServiceError("AI service encountered an unexpected error.", {
    code: "GROQ_UPSTREAM_ERROR",
    httpStatus: 502,
    upstreamStatus: status,
  });
}

/**
 * Call Groq Chat Completions API with hybrid recruiter context
 */
async function callGroqChat({ systemPrompt, userMessage, conversationHistory = [] }) {
  const { apiKey, model, timeoutMs } = getGroqConfig();

  if (!apiKey) {
    console.error("❌ [Groq Config Error] GROQ_API_KEY environment variable is missing.");
    throw new GroqServiceError("GROQ_API_KEY is not configured.", {
      code: "GROQ_CONFIG_ERROR",
      httpStatus: 500,
    });
  }

  if (!userMessage || typeof userMessage !== "string" || !userMessage.trim()) {
    throw new GroqServiceError("Message text is required.", {
      code: "GROQ_INVALID_REQUEST",
      httpStatus: 400,
    });
  }

  const groq = new Groq({
    apiKey,
    timeout: timeoutMs,
    maxRetries: 0,
  });

  const historyMessages = mapHistoryToMessages(conversationHistory);
  const messages = [
    ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
    ...historyMessages,
    { role: "user", content: userMessage.trim() },
  ];

  const requestOptions = {
    model,
    messages,
    temperature: 0.35,
    max_completion_tokens: 1024,
  };

  if (model.startsWith("openai/gpt-oss")) {
    requestOptions.reasoning_effort = "low";
  }

  console.log(`🤖 Calling Groq API (model=${model}, historyMessages=${historyMessages.length}, timeoutMs=${timeoutMs})`);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const completion = await groq.chat.completions.create(requestOptions, {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const content = completion?.choices?.[0]?.message?.content;
    if (!content || typeof content !== "string" || !content.trim()) {
      console.error(`❌ [Groq Invalid Response] Empty or missing message content from model "${model}".`);
      throw new GroqServiceError("AI service returned an empty response.", {
        code: "GROQ_INVALID_RESPONSE",
        httpStatus: 502,
      });
    }

    console.log(`📥 Groq response received (model=${model}, replyLength=${content.trim().length})`);
    return content.trim();
  } catch (error) {
    clearTimeout(timeoutId);
    throw classifyGroqError(error, model);
  }
}

function extractJsonFromText(rawText) {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("Empty response text");
  }

  let cleaned = rawText
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    throw new Error("No valid JSON object found in AI response");
  }
}

/**
 * Call Groq API and parse a structured JSON object response
 */
async function callGroqJSON({
  systemPrompt,
  userMessage,
  temperature = 0.25,
  maxTokens = 2048,
}) {
  const { apiKey, model, timeoutMs } = getGroqConfig();

  if (!apiKey) {
    console.error("❌ [Groq Config Error] GROQ_API_KEY environment variable is missing.");
    throw new GroqServiceError("GROQ_API_KEY is not configured.", {
      code: "GROQ_CONFIG_ERROR",
      httpStatus: 500,
    });
  }

  const groq = new Groq({
    apiKey,
    timeout: timeoutMs,
    maxRetries: 0,
  });

  const messages = [
    ...(systemPrompt ? [{ role: "system", content: systemPrompt }] : []),
    { role: "user", content: userMessage },
  ];

  const requestOptions = {
    model,
    messages,
    temperature,
    max_completion_tokens: maxTokens,
  };

  if (model.startsWith("openai/gpt-oss")) {
    requestOptions.reasoning_effort = "low";
  }

  console.log(`🤖 Calling Groq JSON API (model=${model}, timeoutMs=${timeoutMs})`);

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const completion = await groq.chat.completions.create(requestOptions, {
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const content = completion?.choices?.[0]?.message?.content;
    if (!content || typeof content !== "string" || !content.trim()) {
      console.error(`❌ [Groq Invalid Response] Empty JSON response from model "${model}".`);
      throw new GroqServiceError("AI service returned an empty response.", {
        code: "GROQ_INVALID_RESPONSE",
        httpStatus: 502,
      });
    }

    try {
      const parsed = extractJsonFromText(content);
      console.log(`📥 Groq JSON response parsed (model=${model})`);
      return parsed;
    } catch (parseErr) {
      console.error(`❌ [Groq Invalid JSON] Failed to parse JSON from model "${model}": ${parseErr.message}`);
      throw new GroqServiceError("AI service returned malformed JSON.", {
        code: "GROQ_INVALID_RESPONSE",
        httpStatus: 502,
      });
    }
  } catch (error) {
    clearTimeout(timeoutId);
    throw classifyGroqError(error, model);
  }
}

module.exports = {
  callGroqChat,
  callGroqJSON,
  GroqServiceError,
  DEFAULT_GROQ_MODEL,
};
