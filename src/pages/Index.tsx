import { useState } from "react";
import { AppShell, HeroSection, StatsRow, DataList } from "@/components/applaa";
import { APP_CONFIG } from "@/app-config";

const TODAY_RIDDLE = {
  question: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
  answer: "A map",
  hint: "Think about what you use to find your way around...",
};

export function Index() {
  const [showRiddle, setShowRiddle] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [showHint, setShowHint] = useState(false);

  return (
    <AppShell>
      <HeroSection onCtaClick={() => setShowRiddle(true)} />

      {APP_CONFIG.features.stats && <StatsRow />}

      {/* ── Today's Riddle Overlay ── */}
      {showRiddle && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/95 backdrop-blur-xl p-6 text-center">
          <div className="max-w-lg w-full">
            <div className="mb-6">
              <span className="text-6xl mb-4 block">🧩</span>
              <p className="text-sm font-medium text-foreground/60 mb-2">Today's Challenge</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 leading-relaxed">
                {TODAY_RIDDLE.question}
              </h2>
            </div>

            <div className="space-y-3">
              {!showAnswer && (
                <button
                  onClick={() => setShowHint(true)}
                  className="w-full py-3 px-6 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-lg text-foreground font-medium transition-all duration-200 border border-white/20"
                >
                  💡 Need a Hint?
                </button>
              )}

              {showHint && !showAnswer && (
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <p className="text-sm text-amber-200">
                    💡 {TODAY_RIDDLE.hint}
                  </p>
                </div>
              )}

              <button
                onClick={() => setShowAnswer(true)}
                className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-200 ${
                  showAnswer
                    ? "bg-green-500/20 text-green-300 border border-green-500/30"
                    : "bg-foreground text-background hover:opacity-90"
                }`}
              >
                {showAnswer ? `🎉 ${TODAY_RIDDLE.answer}` : "Show Answer"}
              </button>

              <button
                onClick={() => {
                  setShowRiddle(false);
                  setShowAnswer(false);
                  setShowHint(false);
                }}
                className="w-full py-3 px-6 rounded-xl bg-white/5 hover:bg-white/10 backdrop-blur-lg text-foreground/70 font-medium transition-all duration-200 border border-white/10"
              >
                Close
              </button>
            </div>

            <p className="mt-6 text-xs text-foreground/40">Tap outside to close</p>
          </div>
        </div>
      )}

      {/* ── Past Riddles Section ── */}
      <div className="mt-8">
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">📜</span>
            <h2 className="text-lg font-bold">Past Riddles</h2>
          </div>
          <p className="text-sm text-gray-600 mb-4">Review previous brain teasers and test your memory</p>
          <DataList items={APP_CONFIG.items} />
        </div>
      </div>

      {/* ── How It Works ── */}
      <div className="mt-6">
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>🎮</span> How It Works
          </h2>
          <div className="space-y-3">
            {[
              { emoji: "1️⃣", text: "Open the app each day for a fresh riddle", label: "Daily" },
              { emoji: "2️⃣", text: "Think carefully before revealing the answer", label: "Solve" },
              { emoji: "3️⃣", text: "Use hints if you're stuck", label: "Hint" },
              { emoji: "4️⃣", text: "Build your solving streak!", label: "Streak" },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <span className="text-2xl">{step.emoji}</span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{step.label}</p>
                  <p className="text-xs text-gray-600">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Benefits Grid ── */}
      <div className="mt-6">
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>🧠</span> Why Riddles Help
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { emoji: "⚡", label: "Sharpens mind" },
              { emoji: "💭", label: "Boosts creativity" },
              { emoji: "🎯", label: "Improves focus" },
              { emoji: "🌟", label: "Fun daily habit" },
            ].map((benefit) => (
              <div key={benefit.label} className="text-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
                <div className="text-3xl mb-2">{benefit.emoji}</div>
                <div className="text-xs font-semibold text-gray-700">{benefit.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tips Section ── */}
      <div className="mt-6 mb-8">
        <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-sm">
          <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span>💡</span> Pro Tips
          </h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-0.5">✓</span>
              <span>Read the riddle aloud — sometimes hearing it helps</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-0.5">✓</span>
              <span>Look for wordplay, puns, or double meanings</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-0.5">✓</span>
              <span>Don't rush — let your mind work in the background</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-0.5">✓</span>
              <span>Come back later if you're stuck — fresh eyes help</span>
            </li>
          </ul>
        </div>
      </div>
    </AppShell>
  );
}
