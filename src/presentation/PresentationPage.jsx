import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./deck.css";

/* The deck at /ppt is the Canva deck, shown as it is. To update it:
   export the Canva design as PDF, save it as public/ppt/evolveus-deck.pdf,
   render each page to public/ppt/s-NN.webp, and keep SLIDES in step.
   The text of each entry is that slide's alt text. */
const SLIDES = [
  "Introducing Evolveus. Exams you can trust, results you can act on. For colleges and universities.",
  "What is Evolveus? The exam platform built for colleges: 10 question types, locked-down exams with Safe Exam Browser or kiosk, code that runs inside the exam, AI-assisted grading and session replay.",
  "Why we built it. One exam, four tools, too many gaps. With Evolveus, one place.",
  "Where we stand out: form tools, LMS quizzes, coding tests and proctoring each cover one part; Evolveus connects courses, supervised exams, coding, written answers and topic mastery.",
  "Every question type and language: 10 question types, shared question banks, and code in Python, Java, C, C++, JavaScript, Octave, Scala and more.",
  "Exam integrity: relaxed for practice, locked for exams. Safe Exam Browser or the Evolveus kiosk, approved lab networks, full screen, alerts, shuffling, auto-submit, session replay and an activity log.",
  "Introducing Evo, the AI of Evolveus: creates, examines, grades, reports, understands and assists.",
  "Evo creates and examines: draft questions from your notes, and follow-up questions asked live during the exam.",
  "Evo grades: a suggested mark and remark against your guidelines, for you to review.",
  "Evo reports: how the class did, which option misled them, and course outcome attainment.",
  "Evo understands: the same score can mean different next steps, shown as topic mastery.",
  "Evo assists: ask in plain words; every change waits for your confirmation.",
  "Live in production at Amrita School of Artificial Intelligence: 680K+ answers submitted, 60K+ exam attempts, 26K+ questions, 2,000+ students, 650+ exams, 230+ courses, 80+ faculty.",
  "Every exam, evolved. Less time grading, more time teaching. evolveus.in",
];

const total = SLIDES.length;
const src = (i) => `/ppt/s-${String(i + 1).padStart(2, "0")}.webp`;
const clamp = (i) => Math.max(0, Math.min(total - 1, i));
const fromHash = () => clamp((parseInt(window.location.hash.slice(1), 10) || 1) - 1);

export default function PresentationPage({ onHome }) {
  const [current, setCurrent] = useState(fromHash);
  const touch = useRef(null);
  const go = (step) => setCurrent((c) => clamp(c + step));

  // The site's <body> is a centred, padded column; the deck is full-bleed.
  useLayoutEffect(() => {
    document.body.classList.add("is-deck");
    return () => document.body.classList.remove("is-deck");
  }, []);

  useEffect(() => {
    const was = document.title;
    document.title = "Evolveus deck";
    return () => { document.title = was; };
  }, []);

  // The slide number lives in the address, so a reload keeps your place.
  useEffect(() => {
    window.history.replaceState({}, "", `#${current + 1}`);
    if (current + 1 < total) new Image().src = src(current + 1);
  }, [current]);

  useEffect(() => {
    const press = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // Space on a focused button or link should press it, not move a slide.
      if (e.key === " " && e.target.closest?.("a, button")) return;
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(e.key)) go(1);
      else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) go(-1);
      else if (e.key === "Home") go(-total);
      else if (e.key === "End") go(total);
      else if (e.key === "f" || e.key === "F") fullscreen();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", press);
    return () => window.removeEventListener("keydown", press);
  }, []);

  // Follow a slide number typed into the address.
  useEffect(() => {
    const follow = () => setCurrent(fromHash());
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  // Drop the slide number from the address on the way out.
  const leave = () => {
    window.history.replaceState({}, "", window.location.pathname);
    onHome?.();
  };

  return (
    <div className="dk">
      <main
        className="dk-stage"
        onClick={(e) => go(e.clientX < window.innerWidth / 3 ? -1 : 1)}
        onTouchStart={(e) => {
          // A pinch, or a drag on a zoomed-in slide, is not a swipe.
          const zoomed = e.touches.length > 1 || window.visualViewport?.scale > 1;
          touch.current = zoomed ? null : e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touch.current === null) return;
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) { e.preventDefault(); go(dx < 0 ? 1 : -1); }
        }}
      >
        <img src={src(current)} alt={SLIDES[current]} aria-live="polite" />
      </main>

      <p className="dk-turn">Turn your phone sideways for a bigger slide.</p>

      <nav className="dk-bar" aria-label="Deck controls">
        <button onClick={leave}>← evolveus.in</button>
        <div>
          <button onClick={() => go(-1)} disabled={current === 0} aria-label="Previous slide">‹</button>
          <span>{current + 1} / {total}</span>
          <button onClick={() => go(1)} disabled={current === total - 1} aria-label="Next slide">›</button>
        </div>
        <div>
          <button onClick={fullscreen}>Full screen</button>
          <a href="/ppt/evolveus-deck.pdf" download>PDF</a>
        </div>
      </nav>
    </div>
  );
}

function fullscreen() {
  if (document.fullscreenElement) document.exitFullscreen?.();
  else document.documentElement.requestFullscreen?.();
}
