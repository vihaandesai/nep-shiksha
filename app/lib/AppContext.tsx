"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { Language } from "./modules";

interface AppState {
  phone: string | null;
  language: Language | null;
  hydrated: boolean;
  completedModules: Record<string, boolean>;
  preQuizAnswers: Record<string, number[]>; // moduleId -> answers
  postQuizAnswers: Record<string, number[]>; // moduleId -> answers
  confidenceBefore: Record<string, number>; // moduleId -> 1-5
  confidenceAfter: Record<string, number>;

  setPhone: (phone: string) => void;
  setLanguage: (lang: Language) => void;
  setModuleCompleted: (moduleId: string) => void;
  setPreQuiz: (moduleId: string, answers: number[]) => void;
  setPostQuiz: (moduleId: string, answers: number[]) => void;
  setConfidenceBefore: (moduleId: string, level: number) => void;
  setConfidenceAfter: (moduleId: string, level: number) => void;
  resetAll: () => void;
}

const STORAGE_KEY = "nep-shiksha-state";

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [phone, setPhoneState] = useState<string | null>(null);
  const [language, setLanguageState] = useState<Language | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});
  const [preQuizAnswers, setPreQuizAnswers] = useState<Record<string, number[]>>({});
  const [postQuizAnswers, setPostQuizAnswers] = useState<Record<string, number[]>>({});
  const [confidenceBefore, setConfidenceBeforeState] = useState<Record<string, number>>({});
  const [confidenceAfter, setConfidenceAfterState] = useState<Record<string, number>>({});

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        setPhoneState(s.phone ?? null);
        setLanguageState(s.language ?? null);
        setCompletedModules(s.completedModules || {});
        setPreQuizAnswers(s.preQuizAnswers || {});
        setPostQuizAnswers(s.postQuizAnswers || {});
        setConfidenceBeforeState(s.confidenceBefore || {});
        setConfidenceAfterState(s.confidenceAfter || {});
      }
    } catch {
      // ignore
    }
    setHydrated(true);
  }, []);

  // Persist on change
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ phone, language, completedModules, preQuizAnswers, postQuizAnswers, confidenceBefore, confidenceAfter })
      );
    } catch {
      // ignore
    }
  }, [phone, language, completedModules, preQuizAnswers, postQuizAnswers, confidenceBefore, confidenceAfter, hydrated]);

  const setPhone = useCallback((p: string) => setPhoneState(p), []);
  const setLanguage = useCallback((l: Language) => setLanguageState(l), []);
  const setModuleCompleted = useCallback((id: string) => {
    setCompletedModules((prev) => ({ ...prev, [id]: true }));
  }, []);

  const setPreQuiz = useCallback((moduleId: string, answers: number[]) => {
    setPreQuizAnswers((prev) => ({ ...prev, [moduleId]: answers }));
  }, []);

  const setPostQuiz = useCallback((moduleId: string, answers: number[]) => {
    setPostQuizAnswers((prev) => ({ ...prev, [moduleId]: answers }));
  }, []);

  const setConfidenceBefore = useCallback((moduleId: string, level: number) => {
    setConfidenceBeforeState((prev) => ({ ...prev, [moduleId]: level }));
  }, []);

  const setConfidenceAfter = useCallback((moduleId: string, level: number) => {
    setConfidenceAfterState((prev) => ({ ...prev, [moduleId]: level }));
  }, []);

  const resetAll = useCallback(() => {
    setPhoneState(null);
    setLanguageState(null);
    setCompletedModules({});
    setPreQuizAnswers({});
    setPostQuizAnswers({});
    setConfidenceBeforeState({});
    setConfidenceAfterState({});
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
  }, []);

  return (
    <AppContext.Provider
      value={{
        phone, language, hydrated, completedModules, preQuizAnswers, postQuizAnswers,
        confidenceBefore, confidenceAfter,
        setPhone, setLanguage, setModuleCompleted, setPreQuiz, setPostQuiz,
        setConfidenceBefore, setConfidenceAfter, resetAll,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}