"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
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

const placeholders = [
  "Usne poora din seen karke reply nahi kiya…",
  "Mummy ne phir se comparison shuru kar di…",
  "Bhai ne bina pooche mera charger le liya…",
  "Crush ne story pe react kiya but DM nahi kara…",
];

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

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
      className="surface-card space-y-6"
    >
      {/* Title + Subtitle */}
      <div>
        <h2 className="font-heading text-[1.75rem] leading-none tracking-[0.04em] text-offwhite sm:text-[2rem]">
          Scene Setup
        </h2>
        <p className="mt-1.5 text-[0.8125rem] text-muted">
          Tell us what went down. We&apos;ll write the script.
        </p>
      </div>

      {/* Textarea */}
      <div className="space-y-2">
        <label
          htmlFor="event"
          className="text-[0.8125rem] font-semibold text-offwhite"
        >
          What happened today?
        </label>
        <textarea
          id="event"
          value={event}
          onChange={(input) => onEventChange(input.target.value)}
          placeholder={placeholders[placeholderIndex]}
          maxLength={500}
          className="min-h-[160px] w-full resize-y rounded-xl border border-white/[0.06] bg-charcoal/70 px-4 py-3 text-sm leading-relaxed text-offwhite placeholder:text-dim outline-none transition-all duration-200 focus:border-electric/40 focus:shadow-[0_0_0_3px_rgba(168,85,247,0.12)]"
        />
        {event.length > 400 && (
          <p className="text-xs text-muted">
            Drama mein edit karo — concise = better kalesh.
          </p>
        )}
      </div>

      {/* Relationship Selector — Segmented Button Group */}
      <div className="space-y-2">
        <label className="text-[0.8125rem] font-semibold text-offwhite">
          Relationship
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {RELATIONSHIP_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => onRelationshipChange(option)}
              className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-150 ${relationship === option
                  ? "border-electric/30 bg-electric/12 text-offwhite"
                  : "border-white/[0.08] bg-transparent text-muted hover:bg-white/[0.04] hover:text-offwhite"
                }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Mood Slider */}
      <MoodSlider mood={mood} onChange={onMoodChange} />

      {/* Generate CTA */}
      <button
        type="button"
        className={`neon-button w-full text-[0.875rem] ${isLoading ? "shimmer-overlay" : ""}`}
        onClick={onGenerate}
        disabled={isLoading}
      >
        {isLoading ? "Generating..." : "Generate Kalesh 😈"}
      </button>
    </motion.section>
  );
}
