"use client";

import { useApp } from "../lib/AppContext";
import { MODULES, getModuleTitle } from "../lib/modules";
import { BottomNav } from "../lib/BottomNav";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Star, BookOpen, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function ProgressPage() {
  const { phone, language, completedModules, preQuizAnswers, postQuizAnswers, confidenceBefore, confidenceAfter, hydrated } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !phone) router.push("/phone");
  }, [hydrated, phone, router]);

  if (!hydrated || !phone) return null;

  const completedCount = Object.values(completedModules).filter(Boolean).length;
  const totalModules = MODULES.length;

  return (
    <main className="min-h-screen" style={{ paddingBottom: "80px" }}>
      <div className="px-5 pt-6 pb-2">
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#2A1F1A" }}>
          {language === "hi" ? "आपकी प्रगति" : language === "br" ? "आपनी प्रगति" : "Your Progress"}
        </h1>
        <p style={{ fontSize: "0.9rem", color: "#8A7B6F", marginTop: "4px" }}>
          {language === "hi" ? "अब तक पूरे किए गए मॉड्यूल" : language === "br" ? "अब तक पूरा कइल मॉड्यूल" : "Modules you've completed so far"}
        </p>
      </div>

      {/* Star/circle progress — visual only, no percentages */}
      <div className="px-5 pt-6">
        <div className="flex flex-wrap gap-3 justify-center" style={{ maxWidth: "320px", margin: "0 auto" }}>
          {MODULES.map((mod) => {
            const isComplete = completedModules[mod.id];
            return (
              <Link
                key={mod.id}
                href={`/module/${mod.id}`}
                className="tap-feedback"
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: `2px solid ${isComplete ? "#2D4A6F" : "#D4C9B8"}`,
                  backgroundColor: isComplete ? "#2D4A6F" : "#FAF6F0",
                }}
                title={getModuleTitle(mod, language || "en")}
              >
                {isComplete ? (
                  <Star size={26} color="#FAF6F0" fill="#FAF6F0" strokeWidth={1} />
                ) : (
                  <Star size={26} color="#D4C9B8" strokeWidth={1.5} />
                )}
              </Link>
            );
          })}
        </div>
        <p style={{ fontSize: "0.85rem", color: "#8A7B6F", textAlign: "center", marginTop: "14px" }}>
          {completedCount} of {totalModules} completed
        </p>
      </div>

      {/* Module list with confidence shift */}
      <div className="px-5 pt-8">
        <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#4A3F38", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>
          All Modules
        </h2>

        <div className="flex flex-col gap-3">
          {MODULES.map((mod) => {
            const isComplete = completedModules[mod.id];
            const pre = preQuizAnswers[mod.id] || [];
            const post = postQuizAnswers[mod.id] || [];
            const preScore = pre.filter((a, i) => a === mod.questions[i].correctIndex).length;
            const postScore = post.filter((a, i) => a === mod.questions[i].correctIndex).length;
            const confB = confidenceBefore[mod.id] || 0;
            const confA = confidenceAfter[mod.id] || 0;
            const shift = postScore - preScore;

            return (
              <Link
                key={mod.id}
                href={`/module/${mod.id}`}
                className="tap-feedback block p-4"
                style={{
                  backgroundColor: "#FAF6F0",
                  border: `1px solid ${isComplete ? "#2D4A6F" : "#E5DCC9"}`,
                  borderRadius: "4px",
                }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p style={{ fontSize: "1rem", fontWeight: 700, color: "#2A1F1A", lineHeight: 1.3 }}>
                      {getModuleTitle(mod, language || "en")}
                    </p>
                    {isComplete ? (
                      <div className="flex items-center gap-2 mt-2">
                        <span style={{ fontSize: "0.8rem", color: "#2D4A6F", fontWeight: 700 }}>
                          ✓ Complete
                        </span>
                        {shift !== 0 && (
                          <span style={{ fontSize: "0.8rem", color: shift > 0 ? "#2D5F3F" : "#9E4E2E", display: "flex", alignItems: "center", gap: "2px" }}>
                            <TrendingUp size={14} style={{ transform: shift < 0 ? "rotate(180deg)" : "none" }} />
                            {shift > 0 ? "+" : ""}{shift} score
                          </span>
                        )}
                      </div>
                    ) : (
                      <p style={{ fontSize: "0.8rem", color: "#8A7B6F", marginTop: "4px" }}>
                        Not started
                      </p>
                    )}
                  </div>
                  {isComplete ? (
                    <Star size={22} color="#2D4A6F" fill="#2D4A6F" strokeWidth={1} style={{ flexShrink: 0 }} />
                  ) : (
                    <BookOpen size={20} color="#D4C9B8" strokeWidth={1.5} style={{ flexShrink: 0 }} />
                  )}
                </div>

                {/* Confidence dots if completed */}
                {isComplete && confB > 0 && confA > 0 && (
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <span style={{ fontSize: "0.7rem", color: "#8A7B6F" }}>Before:</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <div key={n} style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: n <= confB ? "#B85C38" : "#E5DCC9" }} />
                        ))}
                      </div>
                    </div>
                    <span style={{ color: "#D4C9B8" }}>→</span>
                    <div className="flex items-center gap-1">
                      <span style={{ fontSize: "0.7rem", color: "#8A7B6F" }}>After:</span>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <div key={n} style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: n <= confA ? "#2D4A6F" : "#E5DCC9" }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      <BottomNav />
    </main>
  );
}