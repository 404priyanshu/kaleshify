"use client";

import { motion } from "framer-motion";

interface MoodSliderProps {
  mood: number;
  onChange: (value: number) => void;
}

const moodMap: Record<number, { label: string; emoji: string; color: string }> = {
  1: { label: "Teasing", emoji: "😌", color: "text-muted" },
  2: { label: "Sassy", emoji: "😏", color: "text-cream/80" },
  3: { label: "Dramatic", emoji: "😤", color: "text-cream" },
  4: { label: "Extra", emoji: "🔥", color: "text-burgundy-light" },
  5: { label: "Filmy Chaos", emoji: "🎬", color: "text-burgundy" },
};

export function MoodSlider({ mood, onChange }: MoodSliderProps) {
  const moodDetails = moodMap[mood] ?? moodMap[3];
  const progress = ((mood - 1) / 4) * 100;

  const trackGradient = `linear-gradient(to right, 
    rgba(122,27,27,0.4) 0%, 
    rgba(155,44,44,0.5) ${progress}%, 
    rgba(232,228,222,0.08) ${progress}%
  )`;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="mood"
          className="text-[0.8125rem] font-bold uppercase tracking-[0.08em] text-muted"
        >
          Drama Level
        </label>
        <motion.span
          key={mood}
          initial={{ scale: 0.7, opacity: 0, y: -5 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
          className={`inline-flex items-center gap-2 rounded-full border border-cream/[0.08] bg-cream/[0.04] px-3.5 py-1.5 text-sm font-semibold backdrop-blur-sm ${moodDetails.color}`}
        >
          <motion.span
            key={`emoji-${mood}`}
            initial={{ rotate: -20, scale: 0.5 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            className="text-base"
          >
            {moodDetails.emoji}
          </motion.span>
          {moodDetails.label}
        </motion.span>
      </div>

      <div className="relative py-1">
        <input
          id="mood"
          type="range"
          min={1}
          max={5}
          step={1}
          value={mood}
          onChange={(event) => onChange(Number(event.target.value))}
          className="w-full cursor-pointer"
          style={{ background: trackGradient }}
        />
      </div>

      <div className="flex justify-between">
        {[1, 2, 3, 4, 5].map((value) => (
          <motion.button
            key={value}
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => onChange(value)}
            className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition-all duration-200 ${mood === value
              ? "border border-burgundy/40 bg-burgundy/15 text-cream shadow-[0_0_12px_rgba(122,27,27,0.15)]"
              : "text-dim hover:bg-cream/[0.06] hover:text-muted"
              }`}
          >
            {value}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
