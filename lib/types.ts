export const RELATIONSHIP_OPTIONS = [
  "Boyfriend",
  "Husband",
  "Brother",
  "Crush",
] as const;

export const TONE_VARIANTS = ["default", "savage", "light"] as const;

export type Relationship = (typeof RELATIONSHIP_OPTIONS)[number];
export type ToneVariant = (typeof TONE_VARIANTS)[number];

export interface GenerateRequestBody {
  event: string;
  relationship: Relationship;
  mood: number;
  variant?: ToneVariant;
}

export interface KaleshOutput {
  title: string;
  argumentPoints: [string, string, string];
  oneLiners: [string, string];
  overdramaticStatement: string;
  raw: string;
}
