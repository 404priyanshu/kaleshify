import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { parseKaleshOutput } from "@/lib/parse-kalesh";
import { buildKaleshPrompt } from "@/lib/prompt-builder";
import {
  RELATIONSHIP_OPTIONS,
  TONE_VARIANTS,
  type GenerateRequestBody,
  type ToneVariant,
} from "@/lib/types";

function isValidRelationship(value: unknown): value is GenerateRequestBody["relationship"] {
  return RELATIONSHIP_OPTIONS.includes(
    value as GenerateRequestBody["relationship"],
  );
}

function isValidVariant(value: unknown): value is ToneVariant {
  return TONE_VARIANTS.includes(value as ToneVariant);
}

function validatePayload(payload: unknown): {
  isValid: boolean;
  error?: string;
  data?: Required<GenerateRequestBody>;
} {
  if (!payload || typeof payload !== "object") {
    return { isValid: false, error: "Invalid request body." };
  }

  const { event, relationship, mood, variant } = payload as Partial<GenerateRequestBody>;

  const cleanedEvent = event?.trim();
  if (!cleanedEvent || cleanedEvent.length < 5) {
    return { isValid: false, error: "Please share at least a short scene from your day." };
  }

  if (!isValidRelationship(relationship)) {
    return { isValid: false, error: "Please choose a valid relationship option." };
  }

  const numericMood = Number(mood);
  if (!Number.isInteger(numericMood) || numericMood < 1 || numericMood > 5) {
    return { isValid: false, error: "Mood must be an integer between 1 and 5." };
  }

  const safeVariant: ToneVariant = isValidVariant(variant) ? variant : "default";

  return {
    isValid: true,
    data: {
      event: cleanedEvent,
      relationship,
      mood: numericMood,
      variant: safeVariant,
    },
  };
}

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing on the server." },
        { status: 500 },
      );
    }

    const body = await request.json();
    const validation = validatePayload(body);

    if (!validation.isValid || !validation.data) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    const { systemPrompt, userPrompt } = buildKaleshPrompt(validation.data);

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
      config: {
        temperature: 0.9,
        systemInstruction: systemPrompt,
      },
      contents: userPrompt,
    });

    const generatedText = response.text?.trim();

    if (!generatedText) {
      return NextResponse.json(
        { error: "AI response was empty. Please try again." },
        { status: 502 },
      );
    }

    const parsed = parseKaleshOutput(generatedText);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("/api/generate failed", error);

    return NextResponse.json(
      {
        error:
          "Kalesh generator is having a filmi breakdown right now. Try once more in a moment.",
      },
      { status: 500 },
    );
  }
}
