import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <motion.header
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="space-y-5 text-center"
    >
      <span className="inline-flex rounded-full border border-hotpink/30 bg-hotpink/10 px-4 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-hotpink">
        Satire Mode On
      </span>

      <h1 className="font-heading text-[3rem] leading-[0.95] tracking-[-0.01em] text-offwhite sm:text-[3.75rem] md:text-[4.5rem]">
        Mood kharab?{" "}
        <span className="bg-gradient-to-r from-electric to-hotpink bg-clip-text text-transparent">
          Kalesh banao.
        </span>
      </h1>

      <p className="mx-auto max-w-xl text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
        Daily trigger daalo, relationship select karo, mood set karo — get
        meme-worthy Hinglish kalesh lines. Pure comedy. Pure drama.
      </p>
    </motion.header>
  );
}
