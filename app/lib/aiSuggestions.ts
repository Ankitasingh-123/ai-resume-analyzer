import { usePuterStore } from "./puter";

export async function getATSFeedback(resumeText: string, role: string) {
  const { ai } = usePuterStore.getState();

  // ❗ Safety check
  if (!resumeText || !role) {
    console.log("Missing resumeText or role");
    return null;
  }

  const prompt = `
You are a professional ATS system.

Analyze the resume for the role: ${role}

Return ONLY JSON in this format:
{
  "missing_keywords": ["..."],
  "mistakes": ["..."],
  "suggestions": ["..."]
}

Rules:
- Be specific to the role
- Give real actionable suggestions
- Keep it short

Resume:
${resumeText}
`;

  try {
    const res = await ai.chat(prompt);

    // 🔍 Extract text safely
    const text =
      typeof res?.message?.content === "string"
        ? res.message.content
        : res?.message?.content?.[0]?.text;

    console.log("AI RAW RESPONSE:", text); // debug

    // ✅ 🔥 FIXED SAFE JSON PARSE
    const cleanedText = text?.match(/{[\s\S]*}/)?.[0];
    const parsed = JSON.parse(cleanedText || "{}");

    return parsed;
  } catch (error) {
    console.error("AI Error:", error);
    return {
      missing_keywords: [],
      mistakes: ["AI response parsing failed"],
      suggestions: ["Try again later"],
    };
  }
}