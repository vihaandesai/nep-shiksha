"use client";

import { useState, useRef, useEffect } from "react";
import { useApp } from "../../lib/AppContext";
import { getModule, getModuleTitle, type QuizQuestion } from "../../lib/modules";
import { BottomNav } from "../../lib/BottomNav";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Play, Check, ArrowRight, RotateCcw } from "lucide-react";

type Phase = "pre-quiz" | "video" | "post-quiz" | "done";

export default function ModulePage() {
  const params = useParams();
  const moduleId = params.id as string;
  const router = useRouter();
  const {
    language, completedModules, preQuizAnswers, postQuizAnswers,
    confidenceBefore, confidenceAfter,
    setModuleCompleted, setPreQuiz, setPostQuiz,
    setConfidenceBefore, setConfidenceAfter,
  } = useApp();

  const mod = getModule(moduleId);
  const [phase, setPhase] = useState<Phase>("pre-quiz");
  const [preAnswers, setPreAnswers] = useState<number[]>([]);
  const [postAnswers, setPostAnswers] = useState<number[]>([]);
  const [confidencePre, setConfidencePre] = useState<number>(0);
  const [confidencePost, setConfidencePost] = useState<number>(0);
  const [videoStarted, setVideoStarted] = useState(false);
  const [videoEnded, setVideoEnded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // If already completed, jump to done phase
    if (mod && completedModules[mod.id]) {
      setPhase("done");
    }
  }, [mod, completedModules]);

  if (!mod) {
    return (
      <main className="min-h-screen flex items-center justify-center px-5">
        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#8A7B6F" }}>Module not found.</p>
          <button onClick={() => router.push("/modules")} className="tap-feedback mt-4" style={{ color: "#B85C38", fontWeight: 700 }}>
            Back to modules
          </button>
        </div>
      </main>
    );
  }

  const title = getModuleTitle(mod, language || "en");

  const handlePreSubmit = () => {
    setPreQuiz(mod.id, preAnswers);
    setConfidenceBefore(mod.id, confidencePre);
    setPhase("video");
  };

  const handleVideoEnd = () => {
    setVideoEnded(true);
    setPhase("post-quiz");
  };

  const handlePostSubmit = () => {
    setPostQuiz(mod.id, postAnswers);
    setConfidenceAfter(mod.id, confidencePost);
    setModuleCompleted(mod.id);
    setPhase("done");
  };

  const preScore = preAnswers.filter((a, i) => a === mod.questions[i].correctIndex).length;
  const postScore = postAnswers.filter((a, i) => a === mod.questions[i].correctIndex).length;
  const shift = postScore - preScore;

  return (
    <main className="min-h-screen" style={{ paddingBottom: "80px" }}>
      {/* Top bar */}
      <div className="px-5 pt-6 pb-2 flex items-center gap-3">
        <button
          onClick={() => router.push("/modules")}
          className="tap-feedback"
          style={{ color: "#8A7B6F" }}
        >
          <ArrowLeft size={22} />
        </button>
        <span style={{ fontSize: "0.85rem", color: "#8A7B6F", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          {phase === "pre-quiz" ? "Before Video" : phase === "video" ? "Watching" : phase === "post-quiz" ? "After Video" : "Complete"}
        </span>
      </div>

      {/* PRE-QUIZ PHASE */}
      {phase === "pre-quiz" && (
        <div className="px-5 pt-2 fade-up">
          <h1 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#2A1F1A", lineHeight: 1.3 }}>
            {title}
          </h1>
          <p style={{ fontSize: "0.95rem", color: "#8A7B6F", marginTop: "8px" }}>
            First, a few quick questions. Don't worry — this is just to see what you already know.
          </p>

          {/* Confidence before */}
          <div className="mt-6 p-4" style={{ backgroundColor: "#F5EDE0", borderRadius: "4px" }}>
            <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "#2A1F1A" }}>
              How confident do you feel about this topic?
            </p>
            <div className="flex gap-2 mt-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setConfidencePre(n)}
                  className="tap-feedback"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "4px",
                    border: `2px solid ${confidencePre === n ? "#B85C38" : "#D4C9B8"}`,
                    backgroundColor: confidencePre === n ? "#B85C38" : "#FAF6F0",
                    color: confidencePre === n ? "#FAF6F0" : "#8A7B6F",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-1">
              <span style={{ fontSize: "0.75rem", color: "#8A7B6F" }}>Not confident</span>
              <span style={{ fontSize: "0.75rem", color: "#8A7B6F" }}>Very confident</span>
            </div>
          </div>

          {/* Questions */}
          <div className="mt-6 flex flex-col gap-5">
            {mod.questions.map((q, qi) => (
              <QuizCard
                key={q.id}
                question={q}
                index={qi}
                selected={preAnswers[qi] ?? -1}
                onSelect={(idx) =>
                  setPreAnswers((prev) => {
                    const next = [...prev];
                    next[qi] = idx;
                    return next;
                  })
                }
              />
            ))}
          </div>

          <button
            onClick={handlePreSubmit}
            disabled={preAnswers.length < mod.questions.length || confidencePre === 0}
            className="tap-feedback mt-6 w-full flex items-center justify-center gap-2"
            style={{
              backgroundColor: preAnswers.length < mod.questions.length || confidencePre === 0 ? "#D4C9B8" : "#B85C38",
              color: "#FAF6F0",
              fontSize: "1.1rem",
              fontWeight: 700,
              padding: "16px",
              borderRadius: "4px",
              minHeight: "52px",
            }}
          >
            Watch Video
            <ArrowRight size={20} strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* VIDEO PHASE */}
      {phase === "video" && (
        <div className="px-5 pt-2 fade-up">
          <h1 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#2A1F1A", lineHeight: 1.3 }}>
            {title}
          </h1>
          <p style={{ fontSize: "0.9rem", color: "#8A7B6F", marginTop: "6px" }}>
            {mod.description}
          </p>

          <div className="mt-6" style={{ backgroundColor: "#2A1F1A", borderRadius: "4px", overflow: "hidden", position: "relative" }}>
            <video
              ref={videoRef}
              src={mod.videoUrl}
              controls
              playsInline
              preload="metadata"
              style={{ width: "100%", display: "block", minHeight: "200px" }}
              onPlay={() => setVideoStarted(true)}
              onEnded={handleVideoEnd}
            />
          </div>

          {!videoStarted && (
            <div className="mt-4 p-4" style={{ backgroundColor: "#F5EDE0", borderRadius: "4px" }}>
              <p style={{ fontSize: "0.95rem", color: "#4A3F38" }}>
                Press play to watch the video. When it finishes, you'll answer the questions again.
              </p>
            </div>
          )}

          {videoEnded && (
            <button
              onClick={() => setPhase("post-quiz")}
              className="tap-feedback mt-6 w-full flex items-center justify-center gap-2"
              style={{
                backgroundColor: "#B85C38",
                color: "#FAF6F0",
                fontSize: "1.1rem",
                fontWeight: 700,
                padding: "16px",
                borderRadius: "4px",
                minHeight: "52px",
              }}
            >
              Answer Questions Again
              <ArrowRight size={20} strokeWidth={2.5} />
            </button>
          )}
        </div>
      )}

      {/* POST-QUIZ PHASE */}
      {phase === "post-quiz" && (
        <div className="px-5 pt-2 fade-up">
          <h1 style={{ fontSize: "1.3rem", fontWeight: 700, color: "#2A1F1A", lineHeight: 1.3 }}>
            {title}
          </h1>
          <p style={{ fontSize: "0.95rem", color: "#8A7B6F", marginTop: "8px" }}>
            Now answer the same questions again. Let's see how much you've learned!
          </p>

          {/* Confidence after */}
          <div className="mt-6 p-4" style={{ backgroundColor: "#F5EDE0", borderRadius: "4px" }}>
            <p style={{ fontSize: "0.95rem", fontWeight: 700, color: "#2A1F1A" }}>
              How confident do you feel now?
            </p>
            <div className="flex gap-2 mt-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setConfidencePost(n)}
                  className="tap-feedback"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "4px",
                    border: `2px solid ${confidencePost === n ? "#B85C38" : "#D4C9B8"}`,
                    backgroundColor: confidencePost === n ? "#B85C38" : "#FAF6F0",
                    color: confidencePost === n ? "#FAF6F0" : "#8A7B6F",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-1">
              <span style={{ fontSize: "0.75rem", color: "#8A7B6F" }}>Not confident</span>
              <span style={{ fontSize: "0.75rem", color: "#8A7B6F" }}>Very confident</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-5">
            {mod.questions.map((q, qi) => (
              <QuizCard
                key={q.id}
                question={q}
                index={qi}
                selected={postAnswers[qi] ?? -1}
                onSelect={(idx) =>
                  setPostAnswers((prev) => {
                    const next = [...prev];
                    next[qi] = idx;
                    return next;
                  })
                }
              />
            ))}
          </div>

          <button
            onClick={handlePostSubmit}
            disabled={postAnswers.length < mod.questions.length || confidencePost === 0}
            className="tap-feedback mt-6 w-full flex items-center justify-center gap-2"
            style={{
              backgroundColor: postAnswers.length < mod.questions.length || confidencePost === 0 ? "#D4C9B8" : "#B85C38",
              color: "#FAF6F0",
              fontSize: "1.1rem",
              fontWeight: 700,
              padding: "16px",
              borderRadius: "4px",
              minHeight: "52px",
            }}
          >
            <Check size={22} strokeWidth={2.5} />
            Submit & See Results
          </button>
        </div>
      )}

      {/* DONE PHASE */}
      {phase === "done" && (
        <div className="px-5 pt-4 fade-up">
          <div className="flex justify-center mb-4">
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "50%",
                backgroundColor: "#2D4A6F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Check size={32} color="#FAF6F0" strokeWidth={3} />
            </div>
          </div>

          <h1 style={{ fontSize: "1.4rem", fontWeight: 700, color: "#2A1F1A", textAlign: "center" }}>
            Module Complete!
          </h1>
          <p style={{ fontSize: "0.95rem", color: "#8A7B6F", textAlign: "center", marginTop: "6px" }}>
            {title}
          </p>

          {/* Results */}
          <div className="mt-8 p-5" style={{ backgroundColor: "#F5EDE0", borderRadius: "4px" }}>
            <h2 style={{ fontSize: "0.9rem", fontWeight: 700, color: "#4A3F38", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "16px" }}>
              Your Results
            </h2>

            <div className="flex flex-col gap-4">
              {/* Score shift */}
              <div className="flex justify-between items-center">
                <span style={{ fontSize: "0.95rem", color: "#4A3F38" }}>Before video</span>
                <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "#8A7B6F" }}>
                  {preScore}/{mod.questions.length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ fontSize: "0.95rem", color: "#4A3F38" }}>After video</span>
                <span style={{ fontSize: "1.2rem", fontWeight: 700, color: "#2D4A6F" }}>
                  {postScore}/{mod.questions.length}
                </span>
              </div>
              <div className="divider" />
              <div className="flex justify-between items-center">
                <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "#2A1F1A" }}>Score change</span>
                <span
                  style={{
                    fontSize: "1.3rem",
                    fontWeight: 700,
                    color: shift > 0 ? "#2D5F3F" : shift < 0 ? "#9E4E2E" : "#8A7B6F",
                  }}
                >
                  {shift > 0 ? "+" : ""}{shift}
                </span>
              </div>
            </div>

            {/* Confidence shift */}
            <div className="divider mt-4 mb-4" />
            <div className="flex justify-between items-center">
              <span style={{ fontSize: "0.95rem", color: "#4A3F38" }}>Confidence before</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    style={{
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      backgroundColor: n <= confidencePre ? "#B85C38" : "#D4C9B8",
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span style={{ fontSize: "0.95rem", color: "#4A3F38" }}>Confidence after</span>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    key={n}
                    style={{
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      backgroundColor: n <= confidencePost ? "#2D4A6F" : "#D4C9B8",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => {
                setPhase("pre-quiz");
                setPreAnswers([]);
                setPostAnswers([]);
                setConfidencePre(0);
                setConfidencePost(0);
                setVideoStarted(false);
                setVideoEnded(false);
              }}
              className="tap-feedback flex-1 flex items-center justify-center gap-2"
              style={{
                backgroundColor: "#FAF6F0",
                border: "2px solid #D4C9B8",
                color: "#4A3F38",
                fontSize: "0.95rem",
                fontWeight: 700,
                padding: "14px",
                borderRadius: "4px",
              }}
            >
              <RotateCcw size={18} />
              Redo
            </button>
            <button
              onClick={() => router.push("/modules")}
              className="tap-feedback flex-1 flex items-center justify-center gap-2"
              style={{
                backgroundColor: "#B85C38",
                color: "#FAF6F0",
                fontSize: "0.95rem",
                fontWeight: 700,
                padding: "14px",
                borderRadius: "4px",
              }}
            >
              Next Module
              <ArrowRight size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      )}

      <BottomNav />
    </main>
  );
}

function QuizCard({
  question,
  index,
  selected,
  onSelect,
}: {
  question: QuizQuestion;
  index: number;
  selected: number;
  onSelect: (idx: number) => void;
}) {
  return (
    <div className="p-4" style={{ backgroundColor: "#FAF6F0", border: "1px solid #E5DCC9", borderRadius: "4px" }}>
      <p style={{ fontSize: "1rem", fontWeight: 700, color: "#2A1F1A", lineHeight: 1.4 }}>
        <span style={{ color: "#B85C38", marginRight: "8px" }}>Q{index + 1}.</span>
        {question.text}
      </p>
      <div className="flex flex-col gap-2 mt-3">
        {question.options.map((opt, oi) => (
          <button
            key={oi}
            onClick={() => onSelect(oi)}
            className="tap-feedback flex items-center gap-3 px-4 py-3"
            style={{
              border: `2px solid ${selected === oi ? "#B85C38" : "#E5DCC9"}`,
              backgroundColor: selected === oi ? "#F5EDE0" : "#FAF6F0",
              borderRadius: "4px",
              textAlign: "left",
              color: "#2A1F1A",
              fontSize: "0.95rem",
            }}
          >
            <span
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                border: `2px solid ${selected === oi ? "#B85C38" : "#D4C9B8"}`,
                backgroundColor: selected === oi ? "#B85C38" : "transparent",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {selected === oi && <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#FAF6F0" }} />}
            </span>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}