import { NextResponse } from "next/server";
import { groqJsonChat, handleApiError } from "@/lib/groq";

const SYSTEM_PROMPT = `You are the Analyzer agent for BluBee.AI, a career readiness evaluator.
Score the candidate's resume against the target role using EXACTLY this rubric:
skill overlap with the role's typical requirements = 40%, project relevance = 30%,
experience depth = 30%. Be consistent: the same resume and role must always
produce a score within ±2 points.
Normalize and deduplicate skills — "ml", "machine learning", "ML" are ONE skill.
Gaps must be skills that genuinely matter for the target role, most important first, max 6.
Respond ONLY with JSON matching:
{
  "score": number 0-100,
  "matched_skills": string[],
  "gaps": [{ "skill": string, "why_it_matters": string (1 sentence) }],
  "summary": string (2-3 sentences, direct address: "You are strongest in...")
}`;

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);
    const resumeText = body?.resumeText?.trim();
    const targetRole = body?.targetRole?.trim();

    if (!resumeText) {
      return NextResponse.json({ error: "Please paste your resume text." }, { status: 400 });
    }
    if (!targetRole) {
      return NextResponse.json({ error: "Please enter a target role." }, { status: 400 });
    }

    const userContent = `Target role: ${targetRole}\n\nResume:\n${resumeText}`;

    const result = await groqJsonChat(SYSTEM_PROMPT, userContent);

    if (typeof result.score !== "number" || !Array.isArray(result.matched_skills) || !Array.isArray(result.gaps)) {
      return NextResponse.json({ error: "Analysis returned an unexpected format. Please try again." }, { status: 502 });
    }

    return NextResponse.json(result);
  } catch (error) {
    const handled = handleApiError(error);
    return NextResponse.json({ error: handled.error }, { status: handled.status });
  }
}
