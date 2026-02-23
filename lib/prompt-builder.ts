import type { GenerateRequestBody, ToneVariant } from "@/lib/types";

const moodToneMap: Record<number, string> = {
  1: "light teasing with playful sass",
  2: "snarky but still fun",
  3: "full dramatic soap-opera energy",
  4: "high-voltage filmi sarcasm",
  5: "maximum cinematic chaos with meme energy",
};

function clampMood(value: number): number {
  return Math.min(5, Math.max(1, value));
}

function applyVariant(mood: number, variant: ToneVariant): number {
  if (variant === "savage") {
    return clampMood(mood + 1);
  }

  if (variant === "light") {
    return clampMood(mood - 1);
  }

  return clampMood(mood);
}

export function buildKaleshPrompt(input: Required<GenerateRequestBody>) {
  const adjustedMood = applyVariant(input.mood, input.variant);
  const moodStyle = moodToneMap[adjustedMood];

  const systemPrompt = `You are Kaleshify, a satire-first comedy writer.

Core rules:
- This is humor only; keep it non-toxic and entertainment-focused.
- Never generate violence, hate speech, harassment, abusive slurs, explicit sexual content, threats, or sensitive personal insults.
- Do not shame identity, body, caste, religion, ethnicity, disability, or mental health.
- Keep language Hinglish by default.
- Tone should be dramatic, sarcastic, meme-worthy, and clearly playful.

Output format is mandatory and must be exact:
TITLE: <one short line>
SECTION 1 - Argument Points:
1. <line>
2. <line>
3. <line>
SECTION 2 - One-Liners:
1. <line>
2. <line>
SECTION 3 - Overdramatic Statement:
1. <line>

Hard constraints:
- Exactly 3 argument points.
- Exactly 2 one-liners.
- Exactly 1 overdramatic statement.
- No extra sections, no markdown, no code fences, no disclaimers.`;

  const userPrompt = `Context for the scene:
- Relationship: ${input.relationship}
- Mood level (1-5): ${adjustedMood}
- Tone guidance: ${moodStyle}
- What happened today: ${input.event}

Write lines that are witty and theatrical, but still safe and playful.`;

  return {
    systemPrompt,
    userPrompt,
  };
}
