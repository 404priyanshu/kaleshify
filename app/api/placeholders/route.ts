import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const SYSTEM_PROMPT = `You are a creative Hinglish comedy writer for Kaleshify — a satire app about everyday drama.

Generate exactly 10 short, funny, relatable one-line scenarios in Hinglish that describe petty everyday frustrations with boyfriends, husbands, brothers, or crushes.

Rules:
- Each line must be under 60 characters.
- Keep it playful, dramatic, and meme-worthy.
- No violence, hate speech, slurs, or sensitive topics.
- Mix Hindi and English naturally (Hinglish).
- Output ONLY a numbered list (1. to 10.), nothing else.`;

const USER_PROMPT = `Generate 10 fresh, random, funny Hinglish scenarios. Make each one unique and creative — think everyday desi drama moments. Output only the numbered list.`;

function parseNumberedList(text: string): string[] {
    return text
        .split("\n")
        .map((line) => line.replace(/^\d+[\.\)]\s*/, "").trim())
        .filter((line) => line.length > 0 && line.length <= 80);
}

export async function GET() {
    try {
        if (!process.env.GEMINI_API_KEY) {
            return NextResponse.json(
                { error: "GEMINI_API_KEY is missing." },
                { status: 500 },
            );
        }

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL ?? "gemini-2.0-flash",
            config: {
                temperature: 0.95,
                systemInstruction: SYSTEM_PROMPT,
            },
            contents: USER_PROMPT,
        });

        const text = response.text?.trim();

        if (!text) {
            return NextResponse.json(
                { error: "Empty response from AI." },
                { status: 502 },
            );
        }

        const placeholders = parseNumberedList(text);

        if (placeholders.length === 0) {
            return NextResponse.json(
                { error: "Failed to parse placeholders." },
                { status: 502 },
            );
        }

        return NextResponse.json({ placeholders });
    } catch (error) {
        console.error("/api/placeholders failed", error);
        return NextResponse.json(
            { error: "Failed to generate placeholders." },
            { status: 500 },
        );
    }
}
