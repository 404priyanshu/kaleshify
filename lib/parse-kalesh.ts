import type { KaleshOutput } from "@/lib/types";

const TITLE_REGEX = /TITLE:\s*(.+)/i;
const SECTION_1_REGEX =
  /SECTION\s*1[^\n]*:\s*([\s\S]*?)(?=SECTION\s*2\b|$)/i;
const SECTION_2_REGEX =
  /SECTION\s*2[^\n]*:\s*([\s\S]*?)(?=SECTION\s*3\b|$)/i;
const SECTION_3_REGEX = /SECTION\s*3[^\n]*:\s*([\s\S]*)$/i;

function cleanLine(line: string): string {
  return line
    .replace(/^[-*•]\s*/, "")
    .replace(/^\d+\s*[).:-]\s*/, "")
    .trim();
}

function linesToItems(input: string): string[] {
  return input
    .split("\n")
    .map((line) => cleanLine(line))
    .filter(Boolean);
}

function sentenceCandidates(input: string): string[] {
  return input
    .split(/[.!?]\s+/)
    .map((sentence) => sentence.trim())
    .map((sentence) => sentence.replace(/[.!?]$/, ""))
    .filter((sentence) => sentence.length > 0);
}

function uniqueValues(values: string[]): string[] {
  const deduped: string[] = [];

  for (const value of values) {
    if (!deduped.includes(value)) {
      deduped.push(value);
    }
  }

  return deduped;
}

function ensureCount(primary: string[], fallbackText: string, count: number): string[] {
  // If the model slightly misses formatting, recover from nearby lines/sentences
  // so the UI still gets the exact card counts it expects.
  const merged = uniqueValues([
    ...primary,
    ...sentenceCandidates(fallbackText),
    ...linesToItems(fallbackText),
  ]).filter(Boolean);

  if (merged.length === 0) {
    merged.push("Scene itna intense tha ki dialogue processor hang ho gaya");
  }

  while (merged.length < count) {
    merged.push(merged[merged.length - 1]);
  }

  return merged.slice(0, count);
}

function normalizeTitle(title: string): string {
  const trimmed = title.trim();
  if (trimmed.length > 0) {
    return trimmed;
  }

  return "Aaj Ka Kalesh Bulletin";
}

export function parseKaleshOutput(rawOutput: string): KaleshOutput {
  const normalized = rawOutput.replace(/\r/g, "").trim();

  const title = normalizeTitle(
    normalized.match(TITLE_REGEX)?.[1] ?? normalized.split("\n")[0] ?? "",
  );

  const section1 = normalized.match(SECTION_1_REGEX)?.[1] ?? "";
  const section2 = normalized.match(SECTION_2_REGEX)?.[1] ?? "";
  const section3 = normalized.match(SECTION_3_REGEX)?.[1] ?? "";

  const argumentPoints = ensureCount(linesToItems(section1), section1 || normalized, 3);
  const oneLiners = ensureCount(linesToItems(section2), section2 || normalized, 2);
  const overdramatic = ensureCount(linesToItems(section3), section3 || normalized, 1)[0];

  return {
    title,
    argumentPoints: [argumentPoints[0], argumentPoints[1], argumentPoints[2]],
    oneLiners: [oneLiners[0], oneLiners[1]],
    overdramaticStatement: overdramatic,
    raw: normalized,
  };
}
