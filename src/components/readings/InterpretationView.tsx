"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, ChevronDown, AlertTriangle, CheckCircle, XCircle, HelpCircle, Lightbulb, Shield, BarChart3, Heart } from "lucide-react";
import { calculateYesNoVerdict } from "@/lib/tarot/utils";
import type { AIInterpretation, DrawnCard } from "@/types/tarot";
import { useAppSettings } from "@/components/providers/AppSettingsProvider";

interface InterpretationViewProps {
  interpretation: AIInterpretation;
  cards: DrawnCard[];
  spreadId?: string;
  question?: string;
}

const moodColors: Record<string, string> = {
  hopeful: "bg-green-500/20 text-green-300 border-green-500/30",
  cautious: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  transformative: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  peaceful: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  challenging: "bg-red-500/20 text-red-300 border-red-500/30",
  joyful: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  reflective: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  empowering: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  mysterious: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  balanced: "bg-teal-500/20 text-teal-300 border-teal-500/30",
};

export function InterpretationView({ interpretation, cards, spreadId, question }: InterpretationViewProps) {
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const { t } = useAppSettings();

  const isYesNo = spreadId === "yes-no" || (cards.length === 1 && (cards[0]?.position?.name?.toLowerCase().includes("answer") || Boolean(question)));
  const yesNoVerdict = isYesNo && cards[0] ? calculateYesNoVerdict(cards[0].card, cards[0].isReversed, question) : null;

  const verdictBadgeStyle = yesNoVerdict ? {
    "YES": { bg: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40", icon: CheckCircle, gradient: "from-emerald-500 to-teal-500", glow: "shadow-emerald-500/20" },
    "LIKELY YES": { bg: "bg-green-500/20 text-green-300 border-green-500/40", icon: CheckCircle, gradient: "from-green-500 to-emerald-500", glow: "shadow-green-500/20" },
    "MODERATE YES": { bg: "bg-teal-500/20 text-teal-300 border-teal-500/40", icon: HelpCircle, gradient: "from-teal-500 to-cyan-500", glow: "shadow-teal-500/20" },
    "MODERATE NO": { bg: "bg-amber-500/20 text-amber-300 border-amber-500/40", icon: HelpCircle, gradient: "from-amber-500 to-orange-500", glow: "shadow-amber-500/20" },
    "UNLIKELY": { bg: "bg-orange-500/20 text-orange-300 border-orange-500/40", icon: AlertTriangle, gradient: "from-orange-500 to-rose-500", glow: "shadow-orange-500/20" },
    "NO": { bg: "bg-rose-500/20 text-rose-300 border-rose-500/40", icon: XCircle, gradient: "from-rose-600 to-red-600", glow: "shadow-rose-500/20" }
  }[yesNoVerdict.verdict] : null;

  const VerdictIcon = verdictBadgeStyle?.icon || Sparkles;

  return (
    <div className="space-y-6">
      {/* Yes/No Verdict Card if Yes/No Spread */}
      {isYesNo && yesNoVerdict && verdictBadgeStyle && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className={`glass-card p-6 md:p-8 border-2 border-white/10 ${verdictBadgeStyle.glow} shadow-xl`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className={`w-14 h-14 rounded-2xl ${verdictBadgeStyle.bg} border flex items-center justify-center shrink-0`}>
                <VerdictIcon className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{t("readings.tarotVerdict")}</span>
                <h2 className="text-3xl font-extrabold text-foreground flex items-center gap-3">
                  {yesNoVerdict.verdict}
                  <span className={`text-sm px-3 py-1 rounded-full border ${verdictBadgeStyle.bg}`}>
                    {yesNoVerdict.yesPercentage}% {t("readings.affirmative")}
                  </span>
                </h2>
                {question && <p className="text-sm text-purple-300 mt-1 italic">&ldquo;{question}&rdquo;</p>}
              </div>
            </div>

            <div className="w-full md:w-48 bg-white/5 p-4 rounded-xl border border-white/10">
              <div className="flex justify-between items-center text-xs mb-2">
                <span className="text-muted-foreground">{t("readings.probability")}</span>
                <span className="font-bold text-foreground">{yesNoVerdict.yesPercentage}%</span>
              </div>
              <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden p-0.5 border border-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${yesNoVerdict.yesPercentage}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full bg-gradient-to-r ${verdictBadgeStyle.gradient} rounded-full`}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Summary Card */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 md:p-8">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-foreground">{t("readings.summary")}</h3>
          {interpretation.moodAnalysis && (
            <span className={`ml-auto px-3 py-1 text-xs font-medium rounded-full border ${moodColors[interpretation.moodAnalysis] || moodColors.reflective}`}>
              {interpretation.moodAnalysis}
            </span>
          )}
        </div>
        <p className="text-muted-foreground leading-relaxed">{interpretation.summary}</p>

        {/* Confidence Score */}
        {interpretation.confidenceScore && (
          <div className="mt-4 flex items-center gap-3">
            <BarChart3 className="w-4 h-4 text-purple-400" />
            <span className="text-xs text-muted-foreground">{t("readings.confidence")}</span>
            <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${interpretation.confidenceScore * 100}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
              />
            </div>
            <span className="text-xs text-purple-300 font-medium">{Math.round(interpretation.confidenceScore * 100)}%</span>
          </div>
        )}
      </motion.div>

      {/* Per-Card Analysis */}
      {interpretation.detailedAnalysis && interpretation.detailedAnalysis.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Heart className="w-5 h-5 text-purple-400" />
            {t("readings.cardAnalysis")}
          </h3>
          <div className="space-y-2">
            {interpretation.detailedAnalysis.map((analysis, i) => (
              <div key={i} className="glass-card overflow-hidden">
                <button
                  onClick={() => setExpandedCard(expandedCard === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-purple-500/20 flex items-center justify-center text-xs font-bold text-purple-300">
                      {i + 1}
                    </span>
                    <div>
                      <span className="text-sm font-medium text-foreground">{analysis.cardName}</span>
                      {analysis.isReversed && <span className="ml-2 text-[10px] text-amber-400 font-medium">{t("daily.reversed").toUpperCase()}</span>}
                      <p className="text-xs text-muted-foreground">{analysis.position}</p>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedCard === i ? "rotate-180" : ""}`} />
                </button>
                {expandedCard === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-4 pb-4 border-t border-white/5"
                  >
                    <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{analysis.interpretation}</p>
                    {analysis.advice && (
                      <p className="text-sm text-purple-300 mt-2 italic">💡 {analysis.advice}</p>
                    )}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Action Steps, Warnings, Insights grid */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Action Steps */}
        {interpretation.actionSteps?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-card p-5">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <CheckCircle className="w-4 h-4 text-green-400" /> {t("readings.actionSteps")}
            </h4>
            <ul className="space-y-2">
              {interpretation.actionSteps.map((step, i) => (
                <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="text-green-400 shrink-0">•</span>
                  {step}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Positive Insights */}
        {interpretation.positiveInsights?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="glass-card p-5">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-400" /> {t("readings.positiveInsights")}
            </h4>
            <ul className="space-y-2">
              {interpretation.positiveInsights.map((insight, i) => (
                <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                  <span className="text-amber-400 shrink-0">✦</span>
                  {insight}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Warnings */}
        {interpretation.warnings?.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass-card p-5 border-amber-500/10">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> {t("readings.cautions")}
            </h4>
            <ul className="space-y-2">
              {interpretation.warnings.map((w, i) => (
                <li key={i} className="flex gap-2 text-sm text-amber-200/70">
                  <span className="text-amber-400 shrink-0">⚠</span>
                  {w}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Spiritual Advice */}
        {interpretation.spiritualAdvice && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="glass-card p-5">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-3">
              <Shield className="w-4 h-4 text-purple-400" /> {t("readings.spiritualGuidance")}
            </h4>
            <p className="text-sm text-muted-foreground italic leading-relaxed">{interpretation.spiritualAdvice}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
