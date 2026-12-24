/**
 * DeepBot External Backend Service Integration
 */
async function callDeepBotAPI(messagePayload) {
  const deepbotUrl = (process.env.DEEPBOT_API_URL || "").trim();

  if (!deepbotUrl) {
    console.error("❌ DEEPBOT_API_URL environment variable is missing!");
    throw new Error("DEEPBOT_API_URL is not configured.");
  }

  try {
    const parsedUrl = new URL(deepbotUrl);
    console.log(`🌐 Calling DeepBot API (${parsedUrl.origin}${parsedUrl.pathname})`);
  } catch {
    console.log("🌐 Calling DeepBot API...");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 20000); // 20s timeout

  try {
    const response = await fetch(deepbotUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: messagePayload,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`DeepBot API HTTP ${response.status} error: ${errorText}`);
      throw new Error(`DeepBot API responded with status ${response.status}`);
    }

    const data = await response.json();
    console.log("📥 Raw DeepBot Response received");

    // Extract reply handling various response formats gracefully
    let reply = "";
    if (data?.data?.reply) {
      reply = data.data.reply;
    } else if (data?.reply) {
      reply = data.reply;
    } else if (data?.response) {
      reply = data.response;
    } else if (data?.message) {
      reply = data.message;
    } else if (typeof data === "string") {
      reply = data;
    }

    if (!reply || typeof reply !== "string" || !reply.trim()) {
      console.warn("⚠️ DeepBot returned empty reply, fallback parsing used.");
      reply = typeof data === "object" ? JSON.stringify(data) : String(data);
    }

    return reply.trim();
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === "AbortError") {
      console.error("⏰ DeepBot API request timed out after 20 seconds.");
      throw new Error("DeepBot API request timed out.");
    }
    console.error("❌ DeepBot Service Error:", error.message);
    throw error;
  }
}

module.exports = {
  callDeepBotAPI,
};
