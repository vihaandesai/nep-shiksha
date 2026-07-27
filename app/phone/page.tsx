"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "../lib/AppContext";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

export default function PhonePage() {
  const { setPhone, language } = useApp();
  const router = useRouter();
  const [phoneInput, setPhoneInput] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    const cleaned = phoneInput.replace(/\D/g, "");
    if (cleaned.length < 10) {
      setError("Please enter a valid 10-digit phone number");
      return;
    }
    setError("");
    setPhone(cleaned);
    router.push(language ? "/modules" : "/");
  };

  const handleSkip = () => {
    setPhone("0000000000");
    router.push(language ? "/modules" : "/");
  };

  return (
    <main className="min-h-screen flex flex-col">
      {/* Top bar with back */}
      <div className="px-5 pt-6 pb-2">
        <button
          onClick={() => router.push("/")}
          className="tap-feedback flex items-center gap-2"
          style={{ color: "#8A7B6F", fontSize: "0.95rem" }}
        >
          <ArrowLeft size={20} />
          Back
        </button>
      </div>

      <div className="px-5 pt-8 flex-1 flex flex-col">
        <h1 style={{ fontSize: "1.6rem", fontWeight: 700, color: "#2A1F1A", lineHeight: 1.2 }}>
          Enter your phone number
        </h1>
        <p style={{ fontSize: "0.95rem", color: "#8A7B6F", marginTop: "8px" }}>
          Just your phone number — no password, no email, nothing else.
        </p>

        <div className="mt-8">
          <label
            htmlFor="phone"
            style={{ fontSize: "0.85rem", color: "#4A3F38", fontWeight: 700, display: "block", marginBottom: "8px" }}
          >
            Phone Number
          </label>
          <div className="flex items-center gap-2">
            <span
              style={{
                fontSize: "1.1rem",
                fontWeight: 700,
                color: "#4A3F38",
                padding: "14px 12px",
                backgroundColor: "#F5EDE0",
                borderRadius: "4px",
              }}
            >
              +91
            </span>
            <input
              id="phone"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
              placeholder="9876543210"
              autoFocus
              className="flex-1"
              style={{
                fontSize: "1.15rem",
                padding: "14px 16px",
                border: "2px solid #D4C9B8",
                borderRadius: "4px",
                backgroundColor: "#FAF6F0",
                color: "#2A1F1A",
                outline: "none",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#B85C38")}
              onBlur={(e) => (e.target.style.borderColor = "#D4C9B8")}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            />
          </div>
          {error && (
            <p style={{ fontSize: "0.9rem", color: "#9E4E2E", marginTop: "8px" }}>{error}</p>
          )}
        </div>

        <button
          onClick={handleSubmit}
          className="tap-feedback mt-6 w-full flex items-center justify-center gap-2"
          style={{
            backgroundColor: phoneInput.length >= 10 ? "#B85C38" : "#D4C9B8",
            color: "#FAF6F0",
            fontSize: "1.1rem",
            fontWeight: 700,
            padding: "16px",
            borderRadius: "4px",
            minHeight: "52px",
          }}
        >
          <Check size={22} strokeWidth={2.5} />
          Continue
        </button>

        <button
          onClick={handleSkip}
          className="tap-feedback mt-3 w-full"
          style={{ color: "#8A7B6F", fontSize: "0.9rem", textAlign: "center", padding: "10px" }}
        >
          Skip for now
        </button>
      </div>
    </main>
  );
}