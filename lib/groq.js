import Groq from "groq-sdk";

const MODEL = "llama-3.3-70b-versatile";

function getClient() {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured.");
  }
  return new Groq({ apiKey });
}

function isRateLimited(error) {
  return error?.status === 429 || error?.error?.code === "rate_limit_exceeded";
}

export async function groqJsonChat(systemPrompt, userContent, { temperature = 0.2 } = {}) {
  const client = getClient();
  let lastError = null;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const completion = await client.chat.completions.create({
        model: MODEL,
        temperature,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userContent },
        ],
      });

      const text = completion.choices?.[0]?.message?.content?.trim();
      if (!text) {
        throw new Error("Empty response from model.");
      }

      try {
        return JSON.parse(text);
      } catch {
        lastError = new Error("Malformed JSON from model.");
        continue;
      }
    } catch (error) {
      if (isRateLimited(error)) {
        throw Object.assign(new Error("High traffic right now — try again in a minute."), {
          status: 429,
        });
      }
      lastError = error;
      if (attempt === 0 && !isRateLimited(error)) continue;
      throw error;
    }
  }

  throw lastError || new Error("Failed to get a valid response.");
}

export function handleApiError(error) {
  if (error?.status === 429) {
    return { error: "High traffic right now — try again in a minute.", status: 429 };
  }
  if (error?.message?.includes("GROQ_API_KEY")) {
    return { error: "Server is not configured. Add GROQ_API_KEY to .env.local.", status: 500 };
  }
  return { error: error?.message || "Something went wrong. Please try again.", status: 500 };
}
