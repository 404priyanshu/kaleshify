"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HeroSection } from "@/components/hero-section";
import { InputCard } from "@/components/input-card";
import { OutputSection } from "@/components/output-section";
import type {
  GenerateRequestBody,
  KaleshOutput,
  Relationship,
  ToneVariant,
} from "@/lib/types";

interface FormState {
  event: string;
  relationship: Relationship;
  mood: number;
}

const initialFormState: FormState = {
  event: "",
  relationship: "Boyfriend",
  mood: 3,
};

function formatForClipboard(result: KaleshOutput): string {
  return [
    `TITLE: ${result.title}`,
    "SECTION 1 - Argument Points:",
    `1. ${result.argumentPoints[0]}`,
    `2. ${result.argumentPoints[1]}`,
    `3. ${result.argumentPoints[2]}`,
    "SECTION 2 - One-Liners:",
    `1. ${result.oneLiners[0]}`,
    `2. ${result.oneLiners[1]}`,
    "SECTION 3 - Overdramatic Statement:",
    `1. ${result.overdramaticStatement}`,
  ].join("\n");
}

export function KaleshifyApp() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [lastForm, setLastForm] = useState<FormState | null>(null);
  const [lastVariant, setLastVariant] = useState<ToneVariant>("default");
  const [result, setResult] = useState<KaleshOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const runGeneration = async (variant: ToneVariant, useLastForm = false) => {
    const source = useLastForm && lastForm ? lastForm : form;
    const cleanedEvent = source.event.trim();

    if (cleanedEvent.length < 5) {
      setError(
        "Thoda context do — AI ko bhi toh samajhna padega na."
      );
      return;
    }

    const payload: GenerateRequestBody = {
      event: cleanedEvent,
      relationship: source.relationship,
      mood: source.mood,
      variant,
    };

    setIsLoading(true);
    setError(null);
    setCopied(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as KaleshOutput & { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Kalesh generation failed.");
      }

      setResult(data);
      setLastForm(source);
      setLastVariant(variant);
    } catch (apiError) {
      setError(
        apiError instanceof Error
          ? apiError.message
          : "AI ne kaam karna band kar diya. Ek aur baar try karo."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result) {
      return;
    }

    try {
      await navigator.clipboard.writeText(formatForClipboard(result));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setError("Copy nahi ho paya. Khud se select-all kar lo.");
    }
  };

  return (
    <main className="relative overflow-hidden pb-16">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-4 py-12 sm:px-6 md:py-16">
        <HeroSection />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <InputCard
            event={form.event}
            relationship={form.relationship}
            mood={form.mood}
            isLoading={isLoading}
            onEventChange={(value) =>
              setForm((prev) => ({ ...prev, event: value }))
            }
            onRelationshipChange={(value) =>
              setForm((prev) => ({
                ...prev,
                relationship: value,
              }))
            }
            onMoodChange={(value) =>
              setForm((prev) => ({ ...prev, mood: value }))
            }
            onGenerate={() => runGeneration("default")}
          />

          <OutputSection
            result={result}
            isLoading={isLoading}
            copied={copied}
            onCopy={handleCopy}
            onRegenerate={() => runGeneration(lastVariant, true)}
            onMoreSavage={() => runGeneration("savage", true)}
            onMakeLight={() => runGeneration("light", true)}
          />
        </motion.div>

        {error ? (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-hotpink/25 bg-hotpink/[0.06] px-4 py-3 text-sm text-offwhite/85"
          >
            {error}
          </motion.p>
        ) : null}
      </div>
    </main>
  );
}
