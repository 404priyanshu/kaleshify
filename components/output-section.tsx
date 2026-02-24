"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { KaleshOutput } from "@/lib/types";

interface OutputSectionProps {
  result: KaleshOutput | null;
  isLoading: boolean;
  copied: boolean;
  onCopy: () => void;
  onRegenerate: () => void;
  onMoreSavage: () => void;
  onMakeLight: () => void;
}

const cascade = (i: number) => ({
  initial: { opacity: 0, y: 25, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: {
    duration: 0.5,
    delay: i * 0.1,
    ease: [0.22, 1, 0.36, 1] as const,
  },
});

const loadingMessages = [
  "Kalesh craft ho raha hai… ✍️",
  "Drama level calculate ho raha hai… 📊",
  "Arguments load ho rahe hain… 💣",
  "Filmy dialogues likh rahe hain… 🎬",
  "Spice level adjust ho raha hai… 🌶️",
];

function LoadingSkeleton() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      key="loading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-[400px] flex-col items-center justify-center gap-6"
    >
      {/* Animated ornament */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="text-5xl"
      >
        ✦
      </motion.div>

      {/* Loading bars */}
      <div className="flex w-full max-w-[200px] gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.div
            key={i}
            className="h-1.5 flex-1 rounded-full bg-burgundy/30"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.15,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Rotating message */}
      <AnimatePresence mode="wait">
        <motion.p
          key={msgIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="text-[0.9375rem] font-medium text-muted italic"
        >
          {loadingMessages[msgIndex]}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}

function ArgumentBlock({
  title,
  items,
  delay,
}: {
  title: string;
  items: string[];
  delay: number;
}) {
  return (
    <motion.article className="surface-card space-y-4" {...cascade(delay)}>
      <h4 className="font-heading text-[1.4rem] leading-none tracking-[0.04em] text-cream sm:text-[1.6rem]">
        {title}
      </h4>
      <ol className="space-y-2.5">
        {items.map((line, index) => (
          <motion.li
            key={`${title}-${index}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: delay * 0.1 + index * 0.08, duration: 0.4 }}
            className="group flex gap-3 rounded-xl border border-cream/[0.04] bg-cream/[0.02] p-3.5 text-[0.9375rem] leading-relaxed text-cream/90 transition-all duration-200 hover:border-burgundy/20 hover:bg-burgundy/[0.03]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-burgundy/20 to-burgundy-light/20 text-xs font-bold text-burgundy-light">
              {index + 1}
            </span>
            <span className="pt-0.5">{line}</span>
          </motion.li>
        ))}
      </ol>
    </motion.article>
  );
}

function OneLinerBlock({
  items,
  delay,
}: {
  items: string[];
  delay: number;
}) {
  return (
    <motion.article className="surface-card space-y-4" {...cascade(delay)}>
      <h4 className="font-heading text-[1.4rem] leading-none tracking-[0.04em] text-cream sm:text-[1.6rem]">
        Killer One-Liners 🎤
      </h4>
      <div className="space-y-0 divide-y divide-cream/[0.04]">
        {items.map((line, index) => (
          <motion.p
            key={`oneliner-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay * 0.1 + index * 0.1, duration: 0.4 }}
            className="py-3.5 text-[1rem] font-medium leading-relaxed text-cream/90 italic"
          >
            &ldquo;{line}&rdquo;
          </motion.p>
        ))}
      </div>
    </motion.article>
  );
}

export function OutputSection({
  result,
  isLoading,
  copied,
  onCopy,
  onRegenerate,
  onMoreSavage,
  onMakeLight,
}: OutputSectionProps) {
  return (
    <section className="space-y-5">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingSkeleton />
        ) : result ? (
          <motion.div
            key={result.raw}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid gap-4"
          >
            {/* Title card */}
            <motion.article
              className="surface-card relative overflow-hidden"
              {...cascade(0)}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at top left, rgba(122, 27, 27, 0.08), transparent 60%), " +
                    "radial-gradient(ellipse at bottom right, rgba(196, 162, 101, 0.05), transparent 60%)",
                }}
              />
              <div className="relative">
                <p className="mb-2 text-[0.6875rem] font-bold uppercase tracking-[0.15em] text-burgundy/60">
                  Kalesh Title
                </p>
                <h3 className="font-heading text-[2.25rem] leading-[0.9] tracking-[0.02em] sm:text-[2.75rem]">
                  <span className="gradient-text italic">{result.title}</span>
                </h3>
              </div>
            </motion.article>

            {/* Argument Points */}
            <ArgumentBlock
              title="The Ammunition 💣"
              items={result.argumentPoints}
              delay={1}
            />

            {/* One-Liners */}
            <OneLinerBlock items={result.oneLiners} delay={2} />

            {/* Overdramatic Statement */}
            <motion.article
              className="surface-card relative overflow-hidden"
              {...cascade(3)}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse at bottom, rgba(122, 27, 27, 0.06), transparent 70%)",
                }}
              />
              <div className="relative space-y-3">
                <h4 className="font-heading text-[1.4rem] leading-none tracking-[0.04em] text-cream sm:text-[1.6rem]">
                  The Final Verdict 🎭
                </h4>
                <div className="relative rounded-xl border-l-[3px] border-burgundy/60 bg-gradient-to-r from-burgundy/[0.08] to-transparent py-4 pl-5 pr-4">
                  <span
                    className="pointer-events-none absolute left-4 top-0 select-none font-heading text-[4rem] leading-none text-burgundy/[0.15]"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <p className="relative text-[1.0625rem] font-medium leading-[1.7] text-cream italic">
                    {result.overdramaticStatement}
                  </p>
                </div>
              </div>
            </motion.article>

            {/* Action buttons */}
            <motion.div
              className="flex flex-wrap gap-2 pt-2"
              {...cascade(4)}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onCopy}
                className="ghost-button"
                disabled={isLoading}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={copied ? "copied" : "copy"}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.15 }}
                  >
                    {copied ? "Copied ✓" : "Copy 📋"}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onRegenerate}
                className="ghost-button"
                disabled={isLoading}
              >
                Ek Aur Baar ↻
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onMoreSavage}
                className="ghost-button border-burgundy/15 hover:border-burgundy/30 hover:bg-burgundy/[0.06]"
                disabled={isLoading}
              >
                Aur Tez 🔥
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={onMakeLight}
                className="ghost-button"
                disabled={isLoading}
              >
                Thoda Halka 🕊️
              </motion.button>
            </motion.div>
          </motion.div>
        ) : (
          /* Empty state */
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[400px] flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-cream/[0.08] bg-cream/[0.01]"
          >
            <motion.div
              animate={{
                y: [0, -8, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-6xl"
            >
              🎭
            </motion.div>
            <div className="space-y-2 text-center">
              <p className="font-heading text-[1.5rem] tracking-[0.04em] text-cream italic">
                Yahan kalesh aayega.
              </p>
              <p className="text-[0.875rem] text-muted">
                Pehle apna scene describe karo — baaki AI pe chhod do.
              </p>
            </div>
            <div className="flex gap-1">
              {["😌", "😏", "😤", "🔥", "🎬"].map((emoji, i) => (
                <motion.span
                  key={i}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: "easeInOut",
                  }}
                  className="text-lg"
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
