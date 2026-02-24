"use client";

import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <motion.header
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative space-y-6 text-center"
    >
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-burgundy/25 bg-burgundy/[0.08] px-5 py-2 text-[0.75rem] font-bold uppercase tracking-[0.15em] text-burgundy-light backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-burgundy opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-burgundy" />
          </span>
          Satire Mode On
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="font-heading text-[3.5rem] leading-[0.9] tracking-tight text-cream sm:text-[4.5rem] md:text-[5.5rem] lg:text-[6.5rem]"
      >
        Mood kharab?
        <br />
        <span className="gradient-text italic">Kalesh banao.</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mx-auto max-w-lg text-[1.0625rem] leading-relaxed text-muted sm:text-lg"
      >
        Trigger daalo, mood set karo — get meme-worthy
        Hinglish kalesh lines. Pure comedy. Pure drama. 🎭
      </motion.p>

      {/* Ornamental divider */}
      <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="ornament-divider mx-auto max-w-xs"
      >
        ✦
      </motion.div>
    </motion.header>
  );
}
