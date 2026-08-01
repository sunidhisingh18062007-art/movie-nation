"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/shared/GlassCard";
import { Compass, Heart, Sparkles, Shield, Flame, Droplets, Wind, Mountain } from "lucide-react";
import { useAppSettings } from "@/components/providers/AppSettingsProvider";

interface SignInfo {
  name: string;
  emoji: string;
  element: "Fire" | "Earth" | "Air" | "Water";
}

const SIGNS: SignInfo[] = [
  { name: "Aries", emoji: "♈", element: "Fire" },
  { name: "Taurus", emoji: "♉", element: "Earth" },
  { name: "Gemini", emoji: "♊", element: "Air" },
  { name: "Cancer", emoji: "♋", element: "Water" },
  { name: "Leo", emoji: "♌", element: "Fire" },
  { name: "Virgo", emoji: "♍", element: "Earth" },
  { name: "Libra", emoji: "♎", element: "Air" },
  { name: "Scorpio", emoji: "♏", element: "Water" },
  { name: "Sagittarius", emoji: "♐", element: "Fire" },
  { name: "Capricorn", emoji: "♑", element: "Earth" },
  { name: "Aquarius", emoji: "♒", element: "Air" },
  { name: "Pisces", emoji: "♓", element: "Water" },
];

const ELEMENT_ICONS = {
  Fire: { icon: Flame, color: "text-amber-400" },
  Earth: { icon: Mountain, color: "text-emerald-400" },
  Air: { icon: Wind, color: "text-sky-400" },
  Water: { icon: Droplets, color: "text-blue-400" },
};

const TAROT_LOVE_ARCHETYPES: Record<string, { card: string; description: string }> = {
  "Fire-Fire": { card: "The Sun", description: "Radiant, passionate, and energetic bond filled with warmth and joy." },
  "Fire-Air": { card: "The Star", description: "Inspirational and visionary union — air fuels fire's aspirations." },
  "Fire-Water": { card: "The Alchemist", description: "Steam and passion — requires emotional balance to avoid burnout." },
  "Fire-Earth": { card: "The Empress", description: "Creative grounding — turning bold fire into lasting tangible results." },
  "Earth-Earth": { card: "The World", description: "Solid, stable, and deeply rooted relationship built for the long term." },
  "Earth-Water": { card: "Two of Cups", description: "Nurturing soil and rain — fertile ground for deep mutual affection." },
  "Earth-Air": { card: "Wheel of Fortune", description: "Practical intellect — balancing grounded stability with fresh perspective." },
  "Air-Air": { card: "The Lovers", description: "Intellectual alignment, open communication, and shared ideals." },
  "Air-Water": { card: "Temperance", description: "Blending emotion and thought — cultivating harmony through understanding." },
  "Water-Water": { card: "The High Priestess", description: "Intuitive, profound, soul-level emotional connection." },
};

function calculateCompatibility(s1: SignInfo, s2: SignInfo) {
  // Deterministic seed based on sign pair
  const hash = (s1.name.charCodeAt(0) * 31 + s2.name.charCodeAt(0) * 17) % 25;
  let baseScore = 70;

  if (s1.element === s2.element) {
    baseScore = 85;
  } else if (
    (s1.element === "Fire" && s2.element === "Air") ||
    (s1.element === "Air" && s2.element === "Fire") ||
    (s1.element === "Earth" && s2.element === "Water") ||
    (s1.element === "Water" && s2.element === "Earth")
  ) {
    baseScore = 88;
  } else {
    baseScore = 62;
  }

  const finalScore = Math.min(98, Math.max(48, baseScore + (hash % 12) - 5));
  const pairKey = [s1.element, s2.element].sort().join("-");
  const loveArchetype = TAROT_LOVE_ARCHETYPES[pairKey] || TAROT_LOVE_ARCHETYPES["Air-Air"];

  return {
    score: finalScore,
    elementHarmony: `${s1.element} & ${s2.element}`,
    loveArchetype,
    summary: `${s1.name} (${s1.element}) and ${s2.name} (${s2.element}) create a dynamic alignment. ${s1.element === s2.element ? "Sharing the same element brings natural understanding and shared values." : "Their complementary elements create a rich tapestry of growth and balance."}`,
    advice: finalScore >= 80
      ? "Nurture this high-vibrational bond by celebrating your shared goals while honoring individual freedom."
      : finalScore >= 65
      ? "Communication and emotional transparency will transform small frictions into deeper intimacy."
      : "Patience and active listening will unlock the sacred balance within your contrasting energies.",
  };
}

export default function CompatibilityPage() {
  const [selectedSign1, setSelectedSign1] = useState<SignInfo | null>(null);
  const [selectedSign2, setSelectedSign2] = useState<SignInfo | null>(null);
  const { t } = useAppSettings();

  const result = selectedSign1 && selectedSign2 ? calculateCompatibility(selectedSign1, selectedSign2) : null;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold gradient-text flex items-center justify-center gap-2">
          <Compass className="w-8 h-8" /> {t("compat.title")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{t("compat.subtitle")}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Sign 1 Selector */}
        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Heart className="w-4 h-4 text-purple-400" /> {t("compat.yourSign")}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {SIGNS.map((s) => (
              <button
                key={s.name}
                onClick={() => setSelectedSign1(s)}
                className={`p-2.5 text-xs rounded-xl transition-all flex flex-col items-center gap-1 ${
                  selectedSign1?.name === s.name
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm shadow-purple-500/20"
                    : "bg-white/5 text-muted-foreground border border-white/10 hover:bg-white/10"
                }`}
              >
                <span className="text-xl">{s.emoji}</span>
                <span className="font-medium">{s.name}</span>
              </button>
            ))}
          </div>
        </GlassCard>

        {/* Sign 2 Selector */}
        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Heart className="w-4 h-4 text-pink-400" /> {t("compat.partnerSign")}
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {SIGNS.map((s) => (
              <button
                key={s.name}
                onClick={() => setSelectedSign2(s)}
                className={`p-2.5 text-xs rounded-xl transition-all flex flex-col items-center gap-1 ${
                  selectedSign2?.name === s.name
                    ? "bg-pink-500/20 text-pink-300 border border-pink-500/40 shadow-sm shadow-pink-500/20"
                    : "bg-white/5 text-muted-foreground border border-white/10 hover:bg-white/10"
                }`}
              >
                <span className="text-xl">{s.emoji}</span>
                <span className="font-medium">{s.name}</span>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Result Card */}
      {result && selectedSign1 && selectedSign2 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <GlassCard className="p-6 md:p-8 text-center" glow="purple">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="text-4xl">{selectedSign1.emoji}</span>
              <Heart className="w-8 h-8 text-pink-400 animate-pulse" />
              <span className="text-4xl">{selectedSign2.emoji}</span>
            </div>

            <h2 className="text-xl font-bold text-foreground">
              {selectedSign1.name} & {selectedSign2.name}
            </h2>
            <p className="text-xs text-purple-300 mt-1">{result.elementHarmony} Alignment</p>

            <div className="mt-6 max-w-md mx-auto">
              <div className="flex justify-between items-center text-xs mb-2">
                <span className="text-muted-foreground">{t("compat.score")}</span>
                <span className="font-bold text-purple-300">{result.score}%</span>
              </div>
              <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${result.score}%` }}
                  transition={{ duration: 1 }}
                  className={`h-full rounded-full ${
                    result.score >= 80
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500"
                      : result.score >= 65
                      ? "bg-gradient-to-r from-amber-500 to-yellow-500"
                      : "bg-gradient-to-r from-rose-500 to-orange-500"
                  }`}
                />
              </div>
            </div>

            <p className="text-sm text-muted-foreground mt-6 leading-relaxed max-w-2xl mx-auto">{result.summary}</p>
          </GlassCard>

          {/* Love Tarot Archetype */}
          <div className="grid md:grid-cols-2 gap-4">
            <GlassCard className="p-5">
              <h4 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-400" /> {t("compat.archetype")}
              </h4>
              <p className="text-base font-bold text-purple-300 mb-1">{result.loveArchetype.card}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{result.loveArchetype.description}</p>
            </GlassCard>

            <GlassCard className="p-5">
              <h4 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-indigo-400" /> {t("compat.advice")}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed italic">{result.advice}</p>
            </GlassCard>
          </div>
        </motion.div>
      )}
    </div>
  );
}
