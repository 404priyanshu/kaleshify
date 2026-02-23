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

/* ---- Stagger delay for cascade reveal ---- */
const cascade = (i: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay: i * 0.12, ease: "easeOut" as const },
});

const loadingMessages = [
  "Kalesh craft ho raha hai…",
  "Drama level calculate ho raha hai…",
  "Arguments load ho rahe hain…",
  "Filmy dialogues likh rahe hain…",
];

/* ---- Loading skeleton ---- */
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
      className="grid gap-4"
    >
      {[60, 80, 45, 70].map((width, i) => (
        <div
          key={i}
          className="skeleton-pulse rounded-2xl border border-white/[0.06] bg-surface/80 p-6"
        >
          <div
            className="h-4 rounded-lg bg-white/[0.04]"
            style={{ width: `${width}%` }}
          />
          {i === 1 && (
            <>
              <div className="mt-3 h-3 w-[90%] rounded-lg bg-white/[0.03]" />
              <div className="mt-2 h-3 w-[75%] rounded-lg bg-white/[0.03]" />
            </>
          )}
        </div>
      ))}
      <motion.p
        key={msgIndex}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="text-center text-xs text-dim"
      >
        {loadingMessages[msgIndex]}
      </motion.p>
    </motion.div>
  );
}

/* ---- Numbered argument block ---- */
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
    <motion.article className="surface-card space-y-3" {...cascade(delay)}>
      <h4 className="font-heading text-[1.25rem] leading-none tracking-[0.04em] text-offwhite sm:text-[1.5rem]">
        {title}
      </h4>
      <ol className="space-y-3">
        {items.map((line, index) => (
          <li
            key={`${title}-${index}`}
            className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 pl-4 text-[0.9375rem] leading-relaxed text-offwhite/90"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-electric/15 text-xs font-semibold text-electric">
              {index + 1}
            </span>
            <span>{line}</span>
          </li>
        ))}
      </ol>
    </motion.article>
  );
}

/* ---- One-liner block ---- */
function OneLinerBlock({
  items,
  delay,
}: {
  items: string[];
  delay: number;
}) {
  return (
    <motion.article className="surface-card space-y-3" {...cascade(delay)}>
      <h4 className="font-heading text-[1.25rem] leading-none tracking-[0.04em] text-offwhite sm:text-[1.5rem]">
        Killer One-Liners 🎤
      </h4>
      <div className="space-y-0 divide-y divide-white/[0.04]">
        {items.map((line, index) => (
          <p
            key={`oneliner-${index}`}
            className="py-3 text-[1rem] font-medium leading-relaxed text-offwhite/90"
          >
            {line}
          </p>
        ))}
      </div>
    </motion.article>
  );
}

/* ---- Main Output Section ---- */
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
            {/* Title — hero card with ambient gradient */}
            <motion.article
              className="surface-card relative overflow-hidden"
              {...cascade(0)}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl"
                style={{
                  background:
                    "radial-gradient(at top left, rgba(168, 85, 247, 0.08), transparent)",
                }}
              />
              <div className="relative">
                <h3 className="font-heading text-[2rem] leading-[0.95] tracking-[0.02em] text-electric sm:text-[2.5rem]">
                  {result.title}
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

            {/* Overdramatic Statement — dramatic callout */}
            <motion.article
              className="surface-card space-y-3"
              {...cascade(3)}
              style={{
                ...(cascade(3).initial as object),
                ...{ scale: 0.97 },
              }}
            >
              <h4 className="font-heading text-[1.25rem] leading-none tracking-[0.04em] text-offwhite sm:text-[1.5rem]">
                The Final Verdict 🎭
              </h4>
              <div className="relative rounded-xl border-l-[3px] border-hotpink bg-hotpink/[0.06] py-4 pl-5 pr-4">
                <span
                  className="pointer-events-none absolute left-3 top-1 select-none font-heading text-[3rem] leading-none text-hotpink/[0.12]"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <p className="relative text-[1.0625rem] font-medium leading-[1.7] text-offwhite/90">
                  {result.overdramaticStatement}
                </p>
              </div>
            </motion.article>

            {/* Action buttons — below output */}
            <motion.div
              className="flex flex-wrap gap-2 pt-1"
              {...cascade(4)}
            >
              <button
                type="button"
                onClick={onCopy}
                className="ghost-button"
                disabled={isLoading}
              >
                <motion.span
                  key={copied ? "copied" : "copy"}
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.15 }}
                >
                  {copied ? "Copied ✓" : "Copy Karo 📋"}
                </motion.span>
              </button>
              <button
                type="button"
                onClick={onRegenerate}
                className="ghost-button"
                disabled={isLoading}
              >
                Ek Aur Baar 🔄
              </button>
              <button
                type="button"
                onClick={onMoreSavage}
                className="ghost-button border-hotpink/20 hover:border-hotpink/30"
                disabled={isLoading}
              >
                Aur Tez Karo 🔥
              </button>
              <button
                type="button"
                onClick={onMakeLight}
                className="ghost-button"
                disabled={isLoading}
              >
                Thoda Halka 🕊️
              </button>
            </motion.div>
          </motion.div>
        ) : (
          /* Empty state */
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[300px] items-center justify-center rounded-2xl border border-dashed border-white/[0.1] bg-surface/40"
          >
            <div className="space-y-2 text-center">
              <p className="text-[1rem] font-medium text-offwhite">
                Yahan kalesh aayega.
              </p>
              <p className="text-[0.8125rem] text-muted">
                Pehle apna scene describe karo — baaki AI pe chhod do. 😈
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
