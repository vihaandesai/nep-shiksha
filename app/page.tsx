"use client";

import { useApp } from "./lib/AppContext";
import { LANGUAGES, MODULES, type Language } from "./lib/modules";
import { useRouter } from "next/navigation";
import { BookOpen, ArrowRight } from "lucide-react";

export default function Home() {
  const { phone, setPhone, language, setLanguage, completedModules } = useApp();
  const router = useRouter();

  const handleStart = () => {
    if (!phone) {
      router.push("/phone");
    } else if (!language) {
      // scroll to language selector
      document.getElementById("lang-select")?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push("/modules");
    }
  };

  const handleLanguagePick = (lang: Language) => {
    setLanguage(lang);
    if (!phone) {
      router.push("/phone");
    } else {
      router.push("/modules");
    }
  };

  const completedCount = Object.values(completedModules).filter(Boolean).length;
  const totalModules = MODULES.length;

  return (
    <main className="min-h-screen flex flex-col" style={{ paddingBottom: "60px" }}>
      {/* Header strip — flat, no shadow */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-2" style={{ color: "#B85C38" }}>
          <BookOpen size={22} strokeWidth={2.5} />
          <span style={{ fontSize: "15px", fontWeight: 700, letterSpacing: "0.5px" }}>
            NEP SHIKSHA
          </span>
        </div>
      </div>

      {/* Hero — flat color block section */}
      <section className="px-5 pt-4 pb-8" style={{ backgroundColor: "#F5EDE0" }}>
        <h1
          className="fade-up"
          style={{
            fontSize: "clamp(1.8rem, 8vw, 2.6rem)",
            fontWeight: 700,
            lineHeight: 1.2,
            color: "#2A1F1A",
            maxWidth: "480px",
          }}
        >
          Learn NEP 2020 in short, simple videos.
        </h1>
        <p
          className="fade-up"
          style={{
            fontSize: "1.05rem",
            color: "#4A3F38",
            marginTop: "12px",
            maxWidth: "400px",
          }}
        >
          Made for government school teachers. Watch a 4-minute video, answer a few questions, track your progress.
        </p>

        {/* Dominant CTA button */}
        <button
          onClick={handleStart}
          className="tap-feedback flex items-center justify-center gap-2 w-full mt-8"
          style={{
            backgroundColor: "#B85C38",
            color: "#FAF6F0",
            fontSize: "1.15rem",
            fontWeight: 700,
            padding: "18px 24px",
            borderRadius: "4px",
            minHeight: "56px",
          }}
        >
          {phone ? "Start Learning" : "Get Started"}
          <ArrowRight size={24} strokeWidth={2.5} />
        </button>

        {phone && completedCount > 0 && (
          <p style={{ fontSize: "0.9rem", color: "#8A7B6F", marginTop: "14px", textAlign: "center" }}>
            {completedCount} of {totalModules} modules complete
          </p>
        )}
      </section>

      {/* Language selector — large tappable icons, NOT a dropdown */}
      <section id="lang-select" className="px-5 pt-8 pb-6">
        <h2
          style={{
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#2A1F1A",
            marginBottom: "4px",
          }}
        >
          Choose your language
        </h2>
        <p style={{ fontSize: "0.95rem", color: "#8A7B6F", marginBottom: "20px" }}>
          अपनी भाषा चुनें
        </p>

        <div className="flex flex-col gap-3">
          {LANGUAGES.map((lang) => {
            const isActive = language === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => handleLanguagePick(lang.code)}
                className="tap-feedback flex items-center gap-4 px-5 py-4"
                style={{
                  backgroundColor: isActive ? "#B85C38" : "#FAF6F0",
                  border: `2px solid ${isActive ? "#B85C38" : "#D4C9B8"}`,
                  borderRadius: "4px",
                  color: isActive ? "#FAF6F0" : "#2A1F1A",
                }}
              >
                <span style={{ fontSize: "2rem", lineHeight: 1 }}>{lang.flag}</span>
                <div className="flex flex-col items-start">
                  <span style={{ fontSize: "1.1rem", fontWeight: 700 }}>{lang.nativeLabel}</span>
                  <span style={{ fontSize: "0.85rem", opacity: 0.7 }}>{lang.label}</span>
                </div>
                {isActive && <ArrowRight size={22} strokeWidth={2.5} style={{ marginLeft: "auto" }} />}
              </button>
            );
          })}
        </div>
      </section>

      {/* Footer divider */}
      <div className="divider mx-5 my-4" />
      <p style={{ fontSize: "0.8rem", color: "#8A7B6F", textAlign: "center", padding: "0 20px 30px" }}>
        A training tool for NEP 2020 awareness. Free to use.
      </p>
    </main>
  );
}