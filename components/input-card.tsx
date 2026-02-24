"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoodSlider } from "@/components/mood-slider";
import { RELATIONSHIP_OPTIONS, type Relationship } from "@/lib/types";

interface InputCardProps {
  event: string;
  relationship: Relationship;
  mood: number;
  isLoading: boolean;
  onEventChange: (value: string) => void;
  onRelationshipChange: (value: Relationship) => void;
  onMoodChange: (value: number) => void;
  onGenerate: () => void;
}

const FALLBACK_PLACEHOLDERS = [
  "Usne poora din seen karke reply nahi kiya…",
  "Mummy ne phir se comparison shuru kar di…",
  "Bhai ne bina pooche mera charger le liya…",
  "Crush ne story pe react kiya but DM nahi kara…",
];

const relationshipEmoji: Record<string, string> = {
  Boyfriend: "💔",
  Husband: "🙄",
  Brother: "😤",
  Crush: "🥺",
};

export function InputCard({
  event,
  relationship,
  mood,
  isLoading,
  onEventChange,
  onRelationshipChange,
  onMoodChange,
  onGenerate,
}: InputCardProps) {
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [aiPlaceholders, setAiPlaceholders] = useState<string[] | null>(null);

  // Fetch AI-generated placeholders on mount
  useEffect(() => {
    let cancelled = false;

    fetch("/api/placeholders")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: { placeholders: string[] }) => {
        if (!cancelled && data.placeholders?.length > 0) {
          setAiPlaceholders(data.placeholders);
          setPlaceholderIndex(0);
        }
      })
      .catch(() => {
        // Silently fall back to hardcoded placeholders
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const activePlaceholders = aiPlaceholders ?? FALLBACK_PLACEHOLDERS;

  // Cycle through placeholders
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % activePlaceholders.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [activePlaceholders]);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="surface-card space-y-7"
    >
      {/* Title + Subtitle */}
      <div>
        <h2 className="font-heading text-[2rem] leading-none tracking-[0.04em] text-cream sm:text-[2.25rem]">
          Scene Setup <span className="italic text-burgundy-light">✦</span>
        </h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
          Tell us what went down. We&apos;ll write the script.
        </p>
      </div>

      {/* Textarea */}
      <div className="space-y-2.5">
        <label
          htmlFor="event"
          className="text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-muted"
        >
          What happened today?
        </label>
        <div className="group relative">
          <textarea
            id="event"
            value={event}
            onChange={(input) => onEventChange(input.target.value)}
            placeholder={activePlaceholders[placeholderIndex]}
            maxLength={500}
            className="min-h-[140px] w-full resize-none rounded-xl border border-cream/[0.08] bg-cream/[0.02] px-4 py-3.5 text-[0.9375rem] leading-relaxed text-cream placeholder:text-dim/70 outline-none transition-all duration-300 focus:border-burgundy/40 focus:bg-cream/[0.04] focus:shadow-[0_0_0_3px_rgba(122,27,27,0.1),0_0_30px_rgba(122,27,27,0.05)]"
          />
          <div className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-cream/[0.04] px-2 py-0.5 text-[0.6875rem] text-dim">
            {event.length}/500
          </div>
        </div>
      </div>

      {/* Relationship Selector */}
      <div className="space-y-2.5">
        <label className="text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-muted">
          Relationship
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {RELATIONSHIP_OPTIONS.map((option) => (
            <motion.button
              key={option}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => onRelationshipChange(option)}
              className={`group relative flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition-all duration-200 ${relationship === option
                ? "border-burgundy/40 bg-burgundy/[0.12] text-cream shadow-[0_0_20px_rgba(122,27,27,0.1)]"
                : "border-cream/[0.06] bg-cream/[0.02] text-muted hover:border-cream/[0.12] hover:bg-cream/[0.04] hover:text-cream"
                }`}
            >
              <span className="text-base">{relationshipEmoji[option]}</span>
              <span>{option}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Mood Slider */}
      <MoodSlider mood={mood} onChange={onMoodChange} />

      {/* Generate CTA */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        className={`neon-button w-full text-base ${isLoading ? "shimmer-overlay" : ""}`}
        onClick={onGenerate}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="inline-block"
            >
              ✦
            </motion.span>
            Generating...
          </span>
        ) : (
          "Generate Kalesh ✦"
        )}
      </motion.button>
    </motion.section>
  );
}
