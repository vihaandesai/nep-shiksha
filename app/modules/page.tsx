"use client";

import { useApp } from "../lib/AppContext";
import { MODULES, getModuleTitle, type Difficulty } from "../lib/modules";
import { BottomNav } from "../lib/BottomNav";
import Link from "next/link";
import { BookOpen, Check, Clock } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const difficultyColor: Record<Difficulty, string> = {
  Easy: "#2D5F3F",
  Medium: "#B85C38",
  Advanced: "#9E4E2E",
};

export default function ModulesPage() {
  const { phone, language, completedModules, hydrated } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !phone) router.push("/phone");
  }, [hydrated, phone, router]);

  if (!hydrated || !phone) return null;

  return (
    <main className="min-h-screen" style={{ paddingBottom: "80px" }}>
      <div className="px-5 pt-6 pb-2">
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#2A1F1A" }}>
          {language === "hi" ? "मॉड्यूल" : language === "br" ? "मॉड्यूल" : "Modules"}
        </h1>
        <p style={{ fontSize: "0.9rem", color: "#8A7B6F", marginTop: "4px" }}>
          {language === "hi" ? "एक विषय चुनें और शुरू करें" : language === "br" ? "एगो विषय चुनीं आ शुरू करीं" : "Pick a topic to begin"}
        </p>
      </div>

      <div className="px-5 pt-4 flex flex-col gap-3">
        {MODULES.map((mod, idx) => {
          const isComplete = completedModules[mod.id];
          const title = getModuleTitle(mod, language || "en");
          return (
            <Link
              key={mod.id}
              href={`/module/${mod.id}`}
              className="tap-feedback block"
              style={{
                backgroundColor: "#FAF6F0",
                border: "1px solid #E5DCC9",
                borderRadius: "4px",
                overflow: "hidden",
              }}
            >
              {/* Thumbnail area */}
              <div
                className="relative flex items-center justify-center"
                style={{
                  backgroundColor: mod.thumbColor,
                  height: "140px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(250, 246, 240, 0.9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <BookOpen size={26} color="#B85C38" strokeWidth={2} style={{ marginLeft: "0" }} />
                </div>

                {/* Duration badge */}
                <span
                  style={{
                    position: "absolute",
                    bottom: "8px",
                    right: "8px",
                    backgroundColor: "rgba(42, 31, 26, 0.7)",
                    color: "#FAF6F0",
                    fontSize: "0.75rem",
                    padding: "3px 8px",
                    borderRadius: "3px",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <Clock size={12} /> {mod.duration}
                </span>

                {/* Completion badge */}
                {isComplete && (
                  <span
                    style={{
                      position: "absolute",
                      top: "8px",
                      right: "8px",
                      backgroundColor: "#2D4A6F",
                      color: "#FAF6F0",
                      borderRadius: "50%",
                      width: "28px",
                      height: "28px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Check size={16} strokeWidth={3} />
                  </span>
                )}
              </div>

              {/* Info */}
              <div className="px-4 py-3">
                <div className="flex items-start justify-between gap-2">
                  <h2 style={{ fontSize: "1.05rem", fontWeight: 700, color: "#2A1F1A", lineHeight: 1.3, flex: 1 }}>
                    {title}
                  </h2>
                </div>

                <div className="flex items-center gap-3 mt-2">
                  <span
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 700,
                      color: difficultyColor[mod.difficulty],
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {mod.difficulty}
                  </span>
                  <span style={{ color: "#D4C9B8", fontSize: "0.8rem" }}>•</span>
                  <span style={{ fontSize: "0.8rem", color: "#8A7B6F" }}>
                    {mod.questions.length} questions
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <BottomNav />
    </main>
  );
}