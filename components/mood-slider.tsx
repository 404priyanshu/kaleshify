import { motion } from "framer-motion";

interface MoodSliderProps {
  mood: number;
  onChange: (value: number) => void;
}

const moodMap: Record<number, { label: string; emoji: string }> = {
  1: { label: "Teasing", emoji: "😌" },
  2: { label: "Sassy", emoji: "😏" },
  3: { label: "Dramatic", emoji: "😤" },
  4: { label: "Extra", emoji: "🔥" },
  5: { label: "Filmy Chaos", emoji: "🎬" },
};

export function MoodSlider({ mood, onChange }: MoodSliderProps) {
  const moodDetails = moodMap[mood] ?? moodMap[3];

  // Gradient stops shift based on mood intensity
  const trackGradient =
    mood <= 2
      ? "linear-gradient(to right, rgba(155,143,187,0.25), rgba(168,85,247,0.3))"
      : mood <= 4
        ? "linear-gradient(to right, rgba(168,85,247,0.25), rgba(217,70,239,0.35))"
        : "linear-gradient(to right, rgba(168,85,247,0.25), rgba(255,47,164,0.4))";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor="mood"
          className="text-[0.8125rem] font-semibold text-offwhite"
        >
          Mood Level
        </label>
        <motion.span
          key={mood}
          initial={{ scale: 0.8, opacity: 0, rotate: -3 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/5 px-3 py-1 text-sm text-offwhite"
        >
          <span>{moodDetails.emoji}</span>
          <span className="font-medium">{moodDetails.label}</span>
        </motion.span>
      </div>

      <input
        id="mood"
        type="range"
        min={1}
        max={5}
        step={1}
        value={mood}
        onChange={(event) => onChange(Number(event.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-lg"
        style={{ background: trackGradient }}
      />

      <div className="flex justify-between text-xs text-muted">
        {[1, 2, 3, 4, 5].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            className={`rounded-lg px-2.5 py-1 transition-all duration-150 ${mood === value
                ? "border border-electric/30 bg-electric/12 text-offwhite"
                : "border border-transparent hover:bg-white/[0.06]"
              }`}
          >
            {value}
          </button>
        ))}
      </div>
    </div>
  );
}
