import React, { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

import Header from "./components/Header";
import TabsBar from "./components/TabsBar";
import ProfileForm from "./components/ProfileForm";
import AssistantView from "./components/AssistantView";
import ResumeScoreView from "./components/ResumeScoreView";
import GeneratedAnswer from "./components/GeneratedAnswer";
import FeedbackBar from "./components/FeedbackBar";

import Landing from "./pages/Landing";
import Contact from "./pages/Contact";

export default function App() {
  // Simple mode switcher (no router): landing | app | contact
  const [mode, setMode] = useState("landing");

  // ===== App-state for the "app" view =====
  const [active, setActive] = useState("assistant");
  const [resumeScore, setResumeScore] = useState({
    score: 72,
    tips: ["Add measurable impact to bullet points", "Match keywords from the JD"],
  });
  const [answers] = useState([
    {
      id: 1,
      title: "Why do you want this role?",
      text:
        "I’m excited by the opportunity to help users build better job applications...",
    },
  ]);
  const [feedback, setFeedback] = useState({});

  // ===== Background theme rotator (keeps your animated background) =====
  const themes = useMemo(
    () => ["theme-aurora", "theme-sunset", "theme-ocean", "theme-mint", "theme-flare", "theme-neon"],
    []
  );
  const [themeIdx, setThemeIdx] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    const body = document.body;
    body.classList.remove(...themes);
    body.classList.add(themes[themeIdx]);
    return () => body.classList.remove(...themes);
  }, [themeIdx, themes]);

  useEffect(() => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setThemeIdx((i) => (i + 1) % themes.length);
    }, 8000);
    return () => clearInterval(timerRef.current);
  }, [themes]);

  const bumpTheme = () => setThemeIdx((i) => (i + 1) % themes.length);

  // ===== Views =====
  if (mode === "landing") {
    return (
      <Landing
        onOpenApp={() => setMode("app")}
        onOpenContact={() => setMode("contact")}
      />
    );
  }

  if (mode === "contact") {
    return (
      <Contact
        onBackHome={() => setMode("landing")}
        onOpenApp={() => setMode("app")}
      />
    );
  }

  // App view
  return (
    <div className="app">
      <Header onGoHome={() => setMode("landing")} />

      <div className="app-body no-sidebar">
        <TabsBar active={active} onSelect={setActive} />

        <main className="main">
          {active === "profile" && (
            <div className="animate-in">
              <ProfileForm />
            </div>
          )}

          {active === "assistant" && (
            <>
              <div className="animate-in">
                <AssistantView
                  onAnalyzeResume={(newScore) => setResumeScore(newScore)}
                  onSearchBackgroundBump={bumpTheme}
                />
              </div>

              <div className="stack">
                <div className="animate-in">
                  <ResumeScoreView data={resumeScore} />
                </div>
              </div>
            </>
          )}

          {active === "score" && (
            <div className="animate-in">
              <ResumeScoreView data={resumeScore} />
            </div>
          )}

          {active === "answers" && (
            <div className="stack">
              {answers.map((a) => (
                <div className="card animate-in" key={a.id}>
                  <GeneratedAnswer
                    answer={a}
                    onCopy={() => navigator.clipboard.writeText(a.text)}
                  />
                  <FeedbackBar
                    value={feedback[a.id]}
                    onChange={(val) =>
                      setFeedback((f) => ({ ...f, [a.id]: val }))
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
