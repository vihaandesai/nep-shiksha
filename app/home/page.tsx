"use client";

import { useApp } from "../lib/AppContext";
import { BottomNav } from "../lib/BottomNav";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { MODULES, getModuleTitle } from "../lib/modules";
import Link from "next/link";
import { BookOpen, Star, ArrowRight, Phone } from "lucide-react";

export default function HomePage() {
  const { phone, language, completedModules } = useApp();
  const router = useRouter();

  const completedCount = Object.values(completedModules).filter(Boolean).length;
  const totalModules = MODULES.length;

  return (
    <main className="min-h-screen" style={{ paddingBottom: "80px" }}>
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2" style={{ color: "#B85C38" }}>
            <BookOpen size={22} strokeWidth={2.5} />
            <span style={{ fontSize: "15px", fontWeight: 700, letterSpacing: "0.5px" }}>
              NEP SHIKSHA
            </span>
          </div>
          {phone && (
            <span style={{ fontSize: "0.8rem", color: "#8A7B6F", display: "flex", alignItems: "center", gap: "4px" }}>
              <Phone size={14} /> +91 {phone.slice(-4)}
            </span>
          )}
        </div>
      </div>

      {/* Welcome section */}
      <section className="px-5 pt-2 pb-6" style={{ backgroundColor: "#F5EDE0" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, color: "#2A1F1A", lineHeight: 1.2 }}>
          {phone ? "Welcome back" : "Welcome"}
        </h1>
        <p style={{ fontSize: "0.95rem", color: "#4A3F38", marginTop: "8px" }}>
          {phone
            ? language === "hi"
              ? "अपनी सीखने की यात्रा जारी रखें"
              : language === "br"
                ? "अपनी सीखने के यात्रा जारी रखीं"
                : "Continue your learning journey"
            : "Learn about NEP 2020 through short, simple videos."}
        </p>

        {/* Progress stars mini */}
        {phone && completedCount > 0 && (
          <div className="flex items-center gap-2 mt-4">
            <div className="flex gap-1">
              {MODULES.map((mod) => (
                <div
                  key={mod.id}
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    backgroundColor: completedModules[mod.id] ? "#2D4A6F" : "#D4C9B8",
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: "0.8rem", color: "#8A7B6F" }}>
              {completedCount}/{totalModules}
            </span>
          </div>
        )}

        <Link
          href="/modules"
          className="tap-feedback flex items-center justify-center gap-2 w-full mt-6"
          style={{
            backgroundColor: "#B85C38",
            color: "#FAF6F0",
            fontSize: "1.1rem",
            fontWeight: 700,
            padding: "16px 24px",
            borderRadius: "4px",
            minHeight: "52px",
          }}
        >
          {phone ? "Go to Modules" : "Start Learning"}
          <ArrowRight size={22} strokeWidth={2.5} />
        </Link>
      </section>

      {/* Continue learning — show next incomplete module */}
      {phone && (
        <div className="px-5 pt-6">
          <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#4A3F38", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "12px" }}>
            Continue Learning
          </h2>
          {MODULES.map((mod) => {
            if (completedModules[mod.id]) return null;
            return (
              <Link
                key={mod.id}
                href={`/module/${mod.id}`}
                className="tap-feedback block p-4 mb-3"
                style={{
                  backgroundColor: "#FAF6F0",
                  border: "1px solid #E5DCC9",
                  borderRadius: "4px",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    style={{
                      width: "48px",
                      height: "48px",
                      borderRadius: "4px",
                      backgroundColor: mod.thumbColor,
                      flexShrink: 0,
                    }}
                  />
                  <div className="flex-1">
                    <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "#2A1F1A" }}>
                      {getModuleTitle(mod, language || "en")}
                    </p>
                    <p style={{ fontSize: "0.8rem", color: "#8A7B6F" }}>
                      {mod.duration} • {mod.difficulty}
                    </p>
                  </div>
                  <ArrowRight size={18} color="#B85C38" />
                </div>
              </Link>
            );
          })}

          {completedCount === totalModules && (
            <div className="p-5 text-center" style={{ backgroundColor: "#F5EDE0", borderRadius: "4px" }}>
              <Star size={32} color="#2D4A6F" fill="#2D4A6F" style={{ margin: "0 auto" }} />
              <p style={{ fontSize: "1rem", fontWeight: 700, color: "#2A1F1A", marginTop: "10px" }}>
                All modules complete!
              </p>
              <p style={{ fontSize: "0.85rem", color: "#8A7B6F", marginTop: "4px" }}>
                Great work. You can review any module anytime.
              </p>
            </div>
          )}
        </div>
      )}

      <BottomNav />
    </main>
  );
}